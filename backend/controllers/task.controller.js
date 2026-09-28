let taskService = require('../services/task.service.js')
let { sendCsv } = require('../utils/exportCSV.util.js')

const TASK_EXPORT_COLUMNS = [
    { header: 'Title', key: 'title' },
    { header: 'Description', key: 'description' },
    { header: 'Priority', key: 'priority' },
    { header: 'Status', key: 'status' },
    { header: 'Due Date', value: (row) => row.dueDate ? new Date(row.dueDate).toLocaleDateString() : '' },
    { header: 'Logged On', value: (row) => row.createdAt ? new Date(row.createdAt).toLocaleString() : '' },
]

let handleCreateTask = async (req, res, next) => {
    try {
        let task = await taskService.createTaskService(req.body, req.user.id)
        res.status(201).json({
            status: true,
            msg: "Task created successfully",
            result: task
        })
    }
    catch (err) {
        next(err)
    }
}

let handleGetTasks = async (req, res, next) => {
    try {
        let { tasks, limitUsed } = await taskService.getTasksService(req.user.id, req.query.limit)
        res.status(200).json({
            status: true,
            limitUsed,
            count: tasks.length,
            result: tasks
        })
    }
    catch (err) {
        next(err)
    }
}

let handleGetTaskById = async (req, res, next) => {
    try {
        let task = await taskService.getTaskByIdService(req.params.id, req.user.id)
        res.status(200).json({
            status: true,
            result: task
        })
    }
    catch (err) {
        next(err)
    }
}

let handleUpdateTask = async (req, res, next) => {
    try {
        let task = await taskService.updateTaskService(req.params.id, req.body, req.user.id)
        res.status(200).json({
            status: true,
            msg: "Task updated successfully",
            result: task
        })
    }
    catch (err) {
        next(err)
    }
}

let handleDeleteTask = async (req, res, next) => {
    try {
        await taskService.deleteTaskService(req.params.id, req.user.id)
        res.status(200).json({
            status: true,
            msg: "Task deleted successfully"
        })
    }
    catch (err) {
        next(err)
    }
}

let handleSetDashboardLimit = async (req, res, next) => {
    try {
        let limitUsed = await taskService.setDashboardLimitService(req.body.limit, req.user.id)
        res.status(200).json({
            status: true,
            msg: "Dashboard task limit updated successfully",
            limitUsed
        })
    }
    catch (err) {
        next(err)
    }
}

let handleExportTasks = async (req, res, next) => {
    try {
        let tasks = await taskService.getAllTasksForExportService(req.user.id)
        sendCsv(res, `agrove-activities-${Date.now()}.csv`, TASK_EXPORT_COLUMNS, tasks)
    }
    catch (err) {
        next(err)
    }
}

module.exports = {
    handleCreateTask,
    handleGetTasks,
    handleGetTaskById,
    handleUpdateTask,
    handleDeleteTask,
    handleSetDashboardLimit,
    handleExportTasks
}