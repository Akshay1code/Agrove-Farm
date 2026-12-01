let analyticsController = require('../controllers/analytics.controller.js')
let express = require('express')
let routes = express.Router()
let authMiddleware = require('../middlewares/auth.middleware.js')
let requireRole = require('../middlewares/role.middleware.js')

routes.get('/crop-by-area', authMiddleware, requireRole('farmer', 'admin'), analyticsController.handleFetchByCropArea)
routes.get('/admin/stats', authMiddleware, requireRole('admin'), analyticsController.handleAdminStats)
routes.get('/admin/audit-logs', authMiddleware, requireRole('admin'), analyticsController.handleAuditLogs)


module.exports = routes;
