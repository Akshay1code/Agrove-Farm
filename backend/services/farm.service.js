const crypto = require("crypto");
let Farm = require('../models/farm.model')
let Task = require('../models/task.model')
const cloudinary = require('./cloudinary.service.js')
const AppError = require("../utils/AppError");
const measurementUnitService = require("./measurementUnit.service");

let normalizeCrops = (mainCrops) => {
    if (Array.isArray(mainCrops)) {
        return mainCrops.map(c => String(c).trim()).filter(Boolean);
    }
    if (typeof mainCrops === "string") {
        return mainCrops.split(",").map(c => c.trim()).filter(Boolean);
    }
    return [];
}

let buildFieldPayload = async (data) => {
    let { fieldName, fieldArea, areaUnit, mainCrops, soilType, waterAvailability, plantingDate, currentCropStage, photoUrl, location } = data || {};

    if (!fieldName || fieldArea === undefined || !mainCrops || !soilType || !waterAvailability || !plantingDate || !currentCropStage) {
        throw new AppError("fieldName, fieldArea, mainCrops, soilType, waterAvailability, plantingDate and currentCropStage are all required", 400);
    }

    const numericArea = Number(fieldArea);
    if (!Number.isFinite(numericArea) || numericArea <= 0) {
        throw new AppError("fieldArea must be a positive number", 400);
    }

    const resolvedUnit = await measurementUnitService.resolveUnit("area", areaUnit);

    return {
        fieldName,
        fieldArea: numericArea,
        areaUnit: resolvedUnit.code,
        mainCrops: normalizeCrops(mainCrops),
        soilType,
        waterAvailability,
        plantingDate,
        currentCropStage,
        photoUrl,
        location: location && Number.isFinite(Number(location.latitude)) && Number.isFinite(Number(location.longitude)) ? { ...location, latitude: Number(location.latitude), longitude: Number(location.longitude), confirmedAt: location.confirmedAt || new Date() } : undefined,
        photoPublicId: data.photoPublicId
    };
}

let setupFarmService = async (data, userId) => {
    if (!data.farmName) {
        throw new AppError("farmName is required", 400);
    }

    let fieldPayloads = [];

    if (data.fields !== undefined && data.fields !== null) {
        if (!Array.isArray(data.fields)) {
            throw new AppError("fields must be an array", 400);
        }
        fieldPayloads = await Promise.all(data.fields.map(field => buildFieldPayload(field)));
    }

    let farm = new Farm({
        user: userId,
        farm_id: crypto.randomUUID(),
        farmName: data.farmName,
        location: data.location,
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

let getFarmService = async (userId, farmId) => {
    let farm = await Farm.findOne({ user: userId, ...(farmId ? { _id: farmId } : {}) });
    return farm;
}

let getFarmsService = async (userId) => Farm.find({ user: userId }).sort({ createdAt: -1 });

let addFieldService = async (data, userId, farmId) => {
    let farm = await Farm.findOne({ user: userId, ...(farmId ? { _id: farmId } : {}) });
    if (!farm) {
        if (farmId) throw new AppError('Selected farm not found', 404);
        farm = new Farm({ user: userId, farm_id: crypto.randomUUID(), farmName: "My Farm", fields: [] });
    }

    let fieldPayload = await buildFieldPayload(data);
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

let updateFieldService = async (fieldId, data, userId, farmId) => {
    let farm = await Farm.findOne({ user: userId, ...(farmId ? { _id: farmId } : {}) });
    let field = farm?.fields.id(fieldId);
    if (!field) throw new AppError('Field not found', 404);
    Object.assign(field, await buildFieldPayload({ ...field.toObject(), ...data }));
    await farm.save();
    return farm;
}

let deleteFieldService = async (fieldId, userId, farmId) => {
    let farm = await Farm.findOne({ user: userId, ...(farmId ? { _id: farmId } : {}) });
    const field = farm?.fields.id(fieldId);
    if (!field) throw new AppError('Field not found', 404);
    const photoPublicId = field.photoPublicId;
    farm.fields.pull(fieldId);
    await farm.save();
    await Task.deleteMany({ user: userId, field: fieldId });
    if (photoPublicId) await cloudinary.deleteImage(photoPublicId).catch(() => {});
    return farm;
}

let deleteFarmService = async (userId, farmId) => {
    const farm = await Farm.findOne({ user: userId, ...(farmId ? { _id: farmId } : {}) });
    if (!farm) throw new AppError('Farm not found', 404);
    const imageIds = [farm.photoPublicId, ...farm.fields.map((field) => field.photoPublicId)].filter(Boolean);
    await Farm.deleteOne({ _id: farm._id });
    await Task.deleteMany({ user: userId, farm: farm._id });
    await Promise.all(imageIds.map((publicId) => cloudinary.deleteImage(publicId).catch(() => {})));
    return farm;
}
let updateFarmService = async (data, userId, farmId) => {
    const farm = await Farm.findOne({ user: userId, ...(farmId ? { _id: farmId } : {}) });
    if (!farm) throw new AppError('Farm not found', 404);
    if (data.farmName !== undefined) farm.farmName = String(data.farmName).trim();
    if (data.location !== undefined) farm.location = String(data.location).trim();
    if (data.photoUrl !== undefined) farm.photoUrl = data.photoUrl;
    await farm.save();
    return farm;
}

module.exports = { setupFarmService, getFarmService, getFarmsService, addFieldService, updateFieldService, deleteFieldService, deleteFarmService, updateFarmService }
