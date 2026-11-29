const crypto = require("crypto");
let Farm = require('../models/farm.model')
let Task = require('../models/task.model')
const cloudinary = require('./cloudinary.service.js')
const AppError = require("../utils/AppError");

let normalizeCrops = (mainCrops) => {
    if (Array.isArray(mainCrops)) {
        return mainCrops.map(c => String(c).trim()).filter(Boolean);
    }
    if (typeof mainCrops === "string") {
        return mainCrops.split(",").map(c => c.trim()).filter(Boolean);
    }
    return [];
}

let buildFieldPayload = (data) => {
    let { fieldName, fieldArea, areaUnit, mainCrops, soilType, waterAvailability, plantingDate, currentCropStage, photoUrl } = data || {};

    if (!fieldName || fieldArea === undefined || !mainCrops || !soilType || !waterAvailability || !plantingDate || !currentCropStage) {
        throw new AppError("fieldName, fieldArea, mainCrops, soilType, waterAvailability, plantingDate and currentCropStage are all required", 400);
    }

    return {
        fieldName,
        fieldArea,
        areaUnit: areaUnit || "hectares",
        mainCrops: normalizeCrops(mainCrops),
        soilType,
        waterAvailability,
        plantingDate,
        currentCropStage,
        photoUrl,
        photoPublicId: data.photoPublicId
    };
}

let setupFarmService = async (data, userId) => {
    let existing = await Farm.findOne({ user: userId });
    if (existing) {
        throw new AppError("Farm details have already been set up for this account", 409);
    }

    if (!data.farmName) {
        throw new AppError("farmName is required", 400);
    }

    let fieldPayloads = [];

    if (data.fields !== undefined && data.fields !== null) {
        if (!Array.isArray(data.fields)) {
            throw new AppError("fields must be an array", 400);
        }
        fieldPayloads = data.fields.map(field => buildFieldPayload(field));
    }

    let farm = new Farm({
        user: userId,
        farm_id: crypto.randomUUID(),
        farmName: data.farmName,
        photoUrl: data.photoUrl,
        photoPublicId: data.photoPublicId,
        fields: fieldPayloads
    });

    try {
        await farm.save();
    } catch (err) {
        if (err.name === "ValidationError") {
            throw new AppError(err.message, 400);
        }
        throw new AppError("Unable to save farm details", 500);
    }

    return farm;
}

let getFarmService = async (userId) => {
    let farm = await Farm.findOne({ user: userId });
    return farm;
}

let addFieldService = async (data, userId) => {
    let farm = await Farm.findOne({ user: userId });
    if (!farm) {
        farm = new Farm({ user: userId, farm_id: crypto.randomUUID(), farmName: "My Farm", fields: [] });
    }

    let fieldPayload = buildFieldPayload(data);
    farm.fields.push(fieldPayload);

    try {
        await farm.save();
    } catch (err) {
        if (err.name === "ValidationError") {
            throw new AppError(err.message, 400);
        }
        throw new AppError("Unable to add field", 500);
    }

    return farm;
}

let updateFieldService = async (fieldId, data, userId) => {
    let farm = await Farm.findOne({ user: userId });
    let field = farm?.fields.id(fieldId);
    if (!field) throw new AppError('Field not found', 404);
    Object.assign(field, buildFieldPayload({ ...field.toObject(), ...data }));
    await farm.save();
    return farm;
}

let deleteFieldService = async (fieldId, userId) => {
    let farm = await Farm.findOne({ user: userId });
    const field = farm?.fields.id(fieldId);
    if (!field) throw new AppError('Field not found', 404);
    const photoPublicId = field.photoPublicId;
    farm.fields.pull(fieldId);
    await farm.save();
    await Task.deleteMany({ user: userId, field: fieldId });
    if (photoPublicId) await cloudinary.deleteImage(photoPublicId).catch(() => {});
    return farm;
}

let deleteFarmService = async (userId) => {
    const farm = await Farm.findOne({ user: userId });
    if (!farm) throw new AppError('Farm not found', 404);
    const imageIds = [farm.photoPublicId, ...farm.fields.map((field) => field.photoPublicId)].filter(Boolean);
    await Farm.deleteOne({ _id: farm._id });
    await Task.deleteMany({ user: userId });
    await Promise.all(imageIds.map((publicId) => cloudinary.deleteImage(publicId).catch(() => {})));
    return farm;
}
let updateFarmService = async (data, userId) => {
    const farm = await Farm.findOne({ user: userId });
    if (!farm) throw new AppError('Farm not found', 404);
    if (data.farmName !== undefined) farm.farmName = String(data.farmName).trim();
    if (data.photoUrl !== undefined) farm.photoUrl = data.photoUrl;
    await farm.save();
    return farm;
}

module.exports = { setupFarmService, getFarmService, addFieldService, updateFieldService, deleteFieldService, deleteFarmService, updateFarmService }
