let Task = require('../models/task.model')
let Users = require('../models/users.model')
const AppError = require("../utils/AppError");

const DEFAULT_LIMIT = 5;

let createTaskService = async (data, userId) => {
    let { title, description, dueDate, priority, status } = data;

    if (!title) {
        throw new AppError("title is required", 400);
    }

    let task = new Task({
        user: userId,
        title,
        description,
        dueDate,
        priority,
        status
    });

    try {
        await task.save();
    } catch (err) {
        if (err.name === "ValidationError") {
            throw new AppError(err.message, 400);
        }
        throw new AppError("Unable to create task", 500);
    }

    return task;
}

let getTasksService = async (userId, queryLimit) => {
    let limit = DEFAULT_LIMIT;

    if (queryLimit !== undefined) {
        let parsed = parseInt(queryLimit, 10);
        if (isNaN(parsed) || parsed <= 0) {
            throw new AppError("limit must be a positive number", 400);
        }
        limit = parsed;
    } else {
        let user = await Users.findById(userId);
        if (user && user.dashboardTaskLimit) {
            limit = user.dashboardTaskLimit;
        }
    }

    let tasks = await Task.find({ user: userId })
        .sort({ createdAt: -1 })
        .limit(limit);

    return { tasks, limitUsed: limit };
}

let getTaskByIdService = async (taskId, userId) => {
    let task = await Task.findOne({ _id: taskId, user: userId });
    if (!task) {
        throw new AppError("Task not found", 404);
    }
    return task;
}

let updateTaskService = async (taskId, data, userId) => {
    let task = await Task.findOne({ _id: taskId, user: userId });
    if (!task) {
        throw new AppError("Task not found", 404);
    }

    let { title, description, dueDate, priority, status } = data;
    if (title !== undefined) task.title = title;
    if (description !== undefined) task.description = description;
    if (dueDate !== undefined) task.dueDate = dueDate;
    if (priority !== undefined) task.priority = priority;
    if (status !== undefined) task.status = status;

    try {
        await task.save();
    } catch (err) {
        if (err.name === "ValidationError") {
            throw new AppError(err.message, 400);
        }
        throw new AppError("Unable to update task", 500);
    }

    return task;
}

let deleteTaskService = async (taskId, userId) => {
    let task = await Task.findOneAndDelete({ _id: taskId, user: userId });
    if (!task) {
        throw new AppError("Task not found", 404);
    }
    return task;
}

let setDashboardLimitService = async (limit, userId) => {
    let parsed = parseInt(limit, 10);
    if (isNaN(parsed) || parsed <= 0) {
        throw new AppError("limit must be a positive number", 400);
    }

    let user = await Users.findByIdAndUpdate(
        userId,
        { dashboardTaskLimit: parsed },
        { new: true }
    );

    if (!user) {
        throw new AppError("User not found", 404);
    }

    return user.dashboardTaskLimit;
}

let getAllTasksForExportService = async (userId) => {
    let tasks = await Task.find({ user: userId }).sort({ createdAt: -1 });
    return tasks;
}

module.exports = {
    createTaskService,
    getTasksService,
    getTaskByIdService,
    updateTaskService,
    deleteTaskService,
    setDashboardLimitService,
    getAllTasksForExportService
}