const mongoose = require("mongoose");

const ACTIVITY_TYPES = ["sowing", "irrigation", "pesticide", "fertiliser", "harvest"];

const taskSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Users",
        required: true
    },
    type: { type: String, enum: ACTIVITY_TYPES, required: true },
    field: { type: require('mongoose').Schema.Types.ObjectId, required: true },
    date: { type: Date, required: true },
    notes: { type: String, trim: true, default: "" },
    yieldKg: { type: Number, min: 0 }
}, { timestamps: true });

const Task = mongoose.model("Task", taskSchema);
Task.ACTIVITY_TYPES = ACTIVITY_TYPES;

module.exports = Task;
