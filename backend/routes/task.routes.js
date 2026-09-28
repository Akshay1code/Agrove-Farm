let taskController = require('../controllers/task.controller.js')
let express = require('express')
let routes = express.Router()
let authMiddleware = require('../middlewares/auth.middleware.js')

routes.post('/', authMiddleware, taskController.handleCreateTask)
routes.get('/', authMiddleware, taskController.handleGetTasks)
routes.patch('/dashboard-limit', authMiddleware, taskController.handleSetDashboardLimit)
routes.get('/export/csv', authMiddleware, taskController.handleExportTasks)
routes.get('/:id', authMiddleware, taskController.handleGetTaskById)
routes.put('/:id', authMiddleware, taskController.handleUpdateTask)
routes.delete('/:id', authMiddleware, taskController.handleDeleteTask)

module.exports = routes;