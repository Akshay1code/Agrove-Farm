const advisoryService = require("../services/advisory.service.js");

const handleGetAdvisory = async (req, res, next) => {
    try {
        const { crop, soil, stage } = req.query;
        const data = await advisoryService.getAdvisoryService({ crop, soil, stage });
        res.status(200).json({
            status: true,
            result: data
        });
    } catch (err) {
        next(err);
    }
};

const handleGetMetadata = async (req, res, next) => {
    try {
        const meta = await advisoryService.getMetadataService();
        res.status(200).json({
            status: true,
            result: meta
        });
    } catch (err) {
        next(err);
    }
};

const handleSeedAdvisory = async (req, res, next) => {
    try {
        const result = await advisoryService.seedDatabaseService();
        res.status(200).json({
            status: true,
            msg: "Advisory Knowledge Base re-seeded successfully",
            count: result.count
        });
    } catch (err) {
        next(err);
    }
};

module.exports = {
    handleGetAdvisory,
    handleGetMetadata,
    handleSeedAdvisory
};
