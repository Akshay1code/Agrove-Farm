const mongoose = require("mongoose");

const PRIORITIES = ["Low", "Medium", "High"];
const STATUSES = ["Pending", "In Progress", "Completed"];

const taskSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Users",
        required: true
    },
    title: {
        type: String,
        required: true,
        trim: true
    },
    description: {
        type: String,
        trim: true,
        default: ""
    },
    dueDate: {
        type: Date
    },
    priority: {
        type: String,
        enum: PRIORITIES,
        default: "Medium"
    },
    status: {
        type: String,
        enum: STATUSES,
        default: "Pending"
    }
}, { timestamps: true });

const Task = mongoose.model("Task", taskSchema);
Task.PRIORITIES = PRIORITIES;
Task.STATUSES = STATUSES;

module.exports = Task;