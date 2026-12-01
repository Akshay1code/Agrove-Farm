let farmController = require('../controllers/farm.controller.js')
let express = require('express')
let routes = express.Router()
let authMiddleware = require('../middlewares/auth.middleware.js')
let requireRole = require('../middlewares/role.middleware.js')

// Both farmers and admins may access their authenticated farm data. The
// service layer still scopes every read/write to req.user.id.
routes.use(authMiddleware, requireRole('farmer', 'admin'))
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
