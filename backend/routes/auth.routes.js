let authController = require('../controllers/auth.controller.js')
let express = require('express')
let routes = express.Router()
let authMiddleware = require('../middlewares/auth.middleware.js')

routes.post('/signup',authController.handleSignup)
routes.post('/signin',authController.handleLogin)
routes.get('/profile',authMiddleware,authController.handleProfile)
routes.post('/update',authMiddleware,authController.handleUpdate)
routes.delete('/delete',authMiddleware,authController.handleDelete)

module.exports = routes;