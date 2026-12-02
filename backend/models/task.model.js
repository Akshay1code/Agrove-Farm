const mongoose = require("mongoose");

const ACTIVITY_TYPES = ["landPreparation", "sowing", "irrigation", "pesticide", "fertiliser", "harvest"];
const expenseSchema = new mongoose.Schema({
    category: { type: String, trim: true, required: true },
    description: { type: String, trim: true, default: '' },
    amount: { type: Number, min: 0, required: true },
    quantity: { type: Number, min: 0 },
    unit: { type: String, trim: true, default: '' }
}, { _id: true });

const taskSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Users",
        required: true
    },
    farm: { type: mongoose.Schema.Types.ObjectId, ref: 'Farm', index: true },
    type: { type: String, enum: ACTIVITY_TYPES, required: true },
    field: { type: require('mongoose').Schema.Types.ObjectId, required: true },
    date: { type: Date, required: true },
    notes: { type: String, trim: true, default: "" },
    yieldKg: { type: Number, min: 0 },
    yieldAmount: { type: Number, min: 0 },
    yieldUnit: { type: String, trim: true },
    farmStage: { type: String, trim: true, default: '' },
    wateringMethod: { type: String, trim: true, default: '' },
    waterQuantity: { type: String, trim: true, default: '' },
    duration: { type: String, trim: true, default: '' },
    resourcesUsed: { type: String, trim: true, default: '' },
    expense: { type: Number, min: 0, default: 0 },
    imageUrl: { type: String, trim: true },
    imagePublicId: { type: String, trim: true },
    details: { type: mongoose.Schema.Types.Mixed, default: {} },
    expenses: { type: [expenseSchema], default: [] },
    totalExpense: { type: Number, min: 0, default: 0 }
}, { timestamps: true });

const Task = mongoose.model("Task", taskSchema);
Task.ACTIVITY_TYPES = ACTIVITY_TYPES;

module.exports = Task;
