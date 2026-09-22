let farmController = require('../controllers/farm.controller.js')
let express = require('express')
let routes = express.Router()
let authMiddleware = require('../middlewares/auth.middleware.js')

routes.post('/setup', authMiddleware, farmController.handleSetupFarm)
routes.get('/get', authMiddleware, farmController.handleGetFarm)
routes.post('/add-field', authMiddleware, farmController.handleAddField)

module.exports = routes;