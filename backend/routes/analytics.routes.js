let analyticsController = require('../controllers/analytics.controller.js')
let express = require('express')
let routes = express.Router()
let authMiddleware = require('../middlewares/auth.middleware.js')

routes.get('/crop-by-area', authMiddleware, analyticsController.handleFetchByCropArea)


module.exports = routes;
