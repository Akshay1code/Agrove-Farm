let farmController = require('../controllers/farm.controller.js')
let express = require('express')
let routes = express.Router()
let authMiddleware = require('../middlewares/auth.middleware.js')

routes.post('/setup', authMiddleware, farmController.handleSetupFarm)
routes.get('/get', authMiddleware, farmController.handleGetFarm)
routes.post('/add-field', authMiddleware, farmController.handleAddField)
routes.put('/field/:fieldId', authMiddleware, farmController.handleUpdateField)
routes.delete('/field/:fieldId', authMiddleware, farmController.handleDeleteField)
routes.get('/export/csv', authMiddleware, farmController.handleExportFields)

module.exports = routes;
