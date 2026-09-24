let authController = require('../controllers/auth.controller.js')
let express = require('express')
let routes = express.Router()
let authMiddleware = require('../middlewares/auth.middleware.js')

routes.post('/signup',authController.handleSignup)
routes.post('/signin',authController.handleLogin)
routes.get('/profile',authMiddleware,authController.handleProfile)
routes.post('/update',authMiddleware,authController.handleUpdate)
routes.delete('/delete',authMiddleware,authController.handleDelete)
routes.post('/create-otp',authController.handleOtpCreate)
routes.post('/verify-otp',authController.handleVerifyOtp)
routes.post('/logout',authMiddleware,authController.handleLogout)
routes.get('/refresh',authController.handleRefreshToken)

module.exports = routes;
