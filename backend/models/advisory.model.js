const mongoose = require("mongoose");
const Farm = require("./farm.model.js");

const advisorySchema = new mongoose.Schema({
    cropName: {
        type: String,
        required: true,
        trim: true,
        index: true
    },
    soilType: {
        type: String,
        required: true,
        trim: true,
        index: true
    },
    overview: {
        title: { type: String, required: true },
        sowingWindow: { type: String, required: true },
        optimalPh: { type: String, required: true },
        temperatureRange: {
            min: { type: String, required: true },
            max: { type: String, required: true },
            optimal: { type: String, required: true }
        },
        waterRequirement: { type: String, required: true },
        summary: { type: String, required: true },
        coverImage: { type: String, required: true }
    },
    soilGuidance: {
        moistureRetention: { type: String, required: true },
        aeration: { type: String, required: true },
        nutrientManagement: { type: String, required: true },
        fertilizerBuffer: { type: String, required: true },
        drainageTip: { type: String, required: true }
    },
    stages: [{
        stageName: {
            type: String,
            required: true,
            enum: Farm.CROP_STAGES
        },
        phenologyCode: { type: String, default: "" },
        title: { type: String, required: true },
        description: { type: String, required: true },
        imageUrl: { type: String, required: true },
        imageCaption: { type: String, default: "" },
        metrics: [{
            label: { type: String, required: true },
            value: { type: String, required: true },
            unit: { type: String, default: "" },
            note: { type: String, default: "" },
            iconType: { type: String, default: "droplet" }
        }],
        keyPractices: [{ type: String }],
        pestDiseaseWatch: {
            name: { type: String, default: "" },
            symptoms: { type: String, default: "" },
            prevention: { type: String, default: "" },
            imageUrl: { type: String, default: "" }
        }
    }],
    microclimateRisks: [{
        riskType: { type: String, required: true },
        title: { type: String, required: true },
        severity: { type: String, default: "High Watch" },
        expectedWindow: { type: String, default: "" },
        temperatureCondition: { type: String, default: "" },
        description: { type: String, required: true },
        actions: [{
            title: { type: String, required: true },
            tag: { type: String, default: "Standard" },
            body: { type: String, required: true },
            iconType: { type: String, default: "tractor" }
        }]
    }]
}, { timestamps: true });

advisorySchema.index({ cropName: 1, soilType: 1 }, { unique: true });

const Advisory = mongoose.model("Advisory", advisorySchema);

module.exports = Advisory;
