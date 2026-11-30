let farmController = require('../controllers/farm.controller.js')
let express = require('express')
let routes = express.Router()
let authMiddleware = require('../middlewares/auth.middleware.js')
let requireRole = require('../middlewares/role.middleware.js')

routes.use(authMiddleware, requireRole('farmer'))
routes.post('/setup', farmController.handleSetupFarm)
routes.get('/get', farmController.handleGetFarm)
routes.get('/list', farmController.handleGetFarms)
routes.get('/all', farmController.handleGetFarms)
routes.put('/update', farmController.handleUpdateFarm)
routes.delete('/delete', farmController.handleDeleteFarm)
routes.post('/add-field', farmController.handleAddField)
routes.put('/field/:fieldId', farmController.handleUpdateField)
routes.delete('/field/:fieldId', farmController.handleDeleteField)
routes.get('/export/csv', farmController.handleExportFields)

module.exports = routes;
