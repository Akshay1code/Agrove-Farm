let taskController = require('../controllers/task.controller.js')
let express = require('express')
let routes = express.Router()
let authMiddleware = require('../middlewares/auth.middleware.js')
let requireRole = require('../middlewares/role.middleware.js')

routes.use(authMiddleware, requireRole('farmer', 'admin'))
routes.post('/', taskController.handleCreateTask)
routes.get('/', taskController.handleGetTasks)
routes.patch('/dashboard-limit', taskController.handleSetDashboardLimit)
routes.get('/export/csv', taskController.handleExportTasks)
routes.get('/:id', taskController.handleGetTaskById)
routes.put('/:id', taskController.handleUpdateTask)
routes.delete('/:id', taskController.handleDeleteTask)

module.exports = routes;
