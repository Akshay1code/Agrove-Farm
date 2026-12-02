const mongoose = require("mongoose");

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI,{
            dbName: process.env.MONGO_DB_NAME || "agrove-farm",
            serverSelectionTimeoutMS: Number(process.env.MONGO_SERVER_SELECTION_TIMEOUT_MS || 10000),
        });

        // Older deployments created a unique user index when one farm per user
        // was allowed. Remove that obsolete index so users can own multiple farms.
        const farmCollection = mongoose.connection.db.collection('farms');
        const farmIndexes = await farmCollection.indexes();
        const legacyUserIndex = farmIndexes.find((index) => index.name === 'user_1' && index.unique);
        if (legacyUserIndex) {
            await farmCollection.dropIndex('user_1');
            console.log('Removed legacy unique farm user index');
        }

        const { ensureDefaultUnits } = require("../services/measurementUnit.service");
        await ensureDefaultUnits();

        console.log(`MongoDB connected: ${mongoose.connection.name}`);
    } catch (error) {
        console.error("MongoDB connection failed:", error.message);
        throw error;
    }
};

module.exports = connectDB;
