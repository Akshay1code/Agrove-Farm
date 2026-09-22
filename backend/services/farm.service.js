const crypto = require("crypto");
let Farm = require('../models/farm.model')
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
    let { fieldName, fieldArea, areaUnit, mainCrops, soilType, waterAvailability, plantingDate, currentCropStage } = data || {};

    if (!fieldName || fieldArea === undefined || !mainCrops || !soilType || !waterAvailability || !plantingDate || !currentCropStage) {
        throw new AppError("fieldName, fieldArea, mainCrops, soilType, waterAvailability, plantingDate and currentCropStage are all required", 400);
    }

    return {
        fieldName,
        fieldArea,
        areaUnit: areaUnit || "acres",
        mainCrops: normalizeCrops(mainCrops),
        soilType,
        waterAvailability,
        plantingDate,
        currentCropStage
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
        throw new AppError("Please complete your farm setup first", 404);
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

module.exports = { setupFarmService, getFarmService, addFieldService }