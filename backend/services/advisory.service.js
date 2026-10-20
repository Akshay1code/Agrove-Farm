const Advisory = require("../models/advisory.model.js");
const Farm = require("../models/farm.model.js");
const ADVISORY_DATA = require("../data/advisorySeedData.js");
const AppError = require("../utils/AppError.js");

const ensureSeeded = async () => {
    const count = await Advisory.countDocuments();
    if (count === 0) {
        console.log("Seeding Advisory Knowledge Base into MongoDB...");
        await Advisory.insertMany(ADVISORY_DATA);
        console.log("Advisory Knowledge Base successfully seeded.");
    }
};

const getAdvisoryService = async ({ crop, soil, stage }) => {
    await ensureSeeded();

    const query = {};
    if (crop) {
        query.cropName = new RegExp(`^${crop.trim()}$`, "i");
    }
    if (soil) {
        query.soilType = new RegExp(`^${soil.trim()}$`, "i");
    }

    let record = await Advisory.findOne(query);

    // If specific crop+soil combination not found, fallback to crop match
    if (!record && crop) {
        record = await Advisory.findOne({ cropName: new RegExp(`^${crop.trim()}$`, "i") });
    }

    // Default fallback to first advisory if still none found
    if (!record) {
        record = await Advisory.findOne();
    }

    if (!record) {
        throw new AppError("No advisory guidance available", 404);
    }

    let activeStage = null;
    if (stage) {
        activeStage = record.stages.find(
            (s) => s.stageName.toLowerCase() === stage.trim().toLowerCase()
        );
    }
    if (!activeStage && record.stages.length > 0) {
        activeStage = record.stages[0];
    }

    return {
        advisory: record,
        activeStage,
        availableStages: Farm.CROP_STAGES
    };
};

const getMetadataService = async () => {
    await ensureSeeded();

    const crops = await Advisory.distinct("cropName");
    const soils = await Advisory.distinct("soilType");

    return {
        crops,
        soils,
        stages: Farm.CROP_STAGES
    };
};

const seedDatabaseService = async () => {
    await Advisory.deleteMany({});
    const inserted = await Advisory.insertMany(ADVISORY_DATA);
    return { count: inserted.length };
};

module.exports = {
    getAdvisoryService,
    getMetadataService,
    seedDatabaseService,
    ensureSeeded
};
