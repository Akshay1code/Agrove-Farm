let taskService = require('../services/task.service.js')
let { sendCsv } = require('../utils/exportCsv.util.js')
const AppError = require('../utils/AppError.js')
const audit = require('../services/audit.service.js')

const TASK_EXPORT_COLUMNS = [
    { header: 'Type', key: 'type' },
    { header: 'Field', value: (row) => row.field?.fieldName || row.field || '' },
    { header: 'Date', value: (row) => row.date ? new Date(row.date).toISOString().slice(0, 10) : '' },
    { header: 'Notes', key: 'notes' },
    { header: 'Yield (kg)', key: 'yieldKg' },
    { header: 'Activity Details', value: (row) => row.details },
    { header: 'Expenses', value: (row) => row.expenses },
    { header: 'Total Expense', key: 'totalExpense' },
]

let handleCreateTask = async (req, res, next) => {
    try {
        let task = await taskService.createTaskService(req.body, req.user.id, req.body.farmId)
        audit.log({ req, action: 'ACTIVITY_CREATE', resourceType: 'Activity', resourceId: task._id })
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
        let { tasks, limitUsed } = await taskService.getTasksService(req.user.id, req.query.limit, req.query.farmId)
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
        let task = await taskService.updateTaskService(req.params.id, req.body, req.user.id, req.body.farmId)
        audit.log({ req, action: 'ACTIVITY_UPDATE', resourceType: 'Activity', resourceId: req.params.id, changes: Object.fromEntries(Object.keys(req.body || {}).map((key) => [key, '[changed]'])) })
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
        audit.log({ req, action: 'ACTIVITY_DELETE', resourceType: 'Activity', resourceId: req.params.id })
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
        if (!tasks.length) throw new AppError('There is no activity data available to export.', 404)
        sendCsv(res, `agrove-activities-${Date.now()}.csv`, TASK_EXPORT_COLUMNS, tasks); audit.log({ req, action: 'EXPORT_ACTIVITIES_CSV', resourceType: 'Activity', resourceId: req.user.id })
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
