const mongoose = require("mongoose");

const CROP_STAGES = [
    "Land Preparation",
    "Sowing/Planting",
    "Germination",
    "Vegetative",
    "Flowering",
    "Fruiting/Grain Filling",
    "Maturity",
    "Harvesting"
];

const fieldSchema = new mongoose.Schema({
    fieldName: {
        type: String,
        required: true,
        trim: true
    },
    fieldArea: {
        type: Number,
        required: true,
        min: 0.0001
    },
    areaUnit: {
        type: String,
        enum: ["hectares", "acres"],
        default: "hectares"
    },
    mainCrops: {
        type: [String],
        required: true,
        validate: {
            validator: (arr) => Array.isArray(arr) && arr.length > 0,
            message: "At least one main crop is required"
        }
    },
    soilType: {
        type: String,
        required: true,
        trim: true
    },
    waterAvailability: {
        type: String,
        required: true,
        trim: true
    },
    plantingDate: {
        type: Date,
        required: true
    },
    currentCropStage: {
        type: String,
        required: true,
        enum: CROP_STAGES
    },
    photoUrl: { type: String, trim: true },
    photoPublicId: { type: String, trim: true }
    ,location: {
        name: String, village: String, district: String, state: String, country: String,
        latitude: { type: Number, min: -90, max: 90 }, longitude: { type: Number, min: -180, max: 180 },
        geocodeId: Number, timezone: String, confirmedAt: Date
    }
}, { timestamps: true });

const farmSchema = new mongoose.Schema({
    farm_id:{
        type:String,
        unique:true
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Users",
        required: true,
        index: true
    },
    farmName: {
        type: String,
        required: true,
        trim: true
    },
    location: { type: String, trim: true },
    photoUrl: { type: String, trim: true },
    photoPublicId: { type: String, trim: true },
    fields: [fieldSchema]
}, { timestamps: true });

const Farm = mongoose.model("Farm", farmSchema);
Farm.CROP_STAGES = CROP_STAGES;

module.exports = Farm;
