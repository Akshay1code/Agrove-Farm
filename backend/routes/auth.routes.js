let authController = require('../controllers/auth.controller.js')
let express = require('express')
let routes = express.Router()
let authMiddleware = require('../middlewares/auth.middleware.js')
let requireRole = require('../middlewares/role.middleware.js')

routes.post('/signup',authController.handleSignup)
routes.post('/signin',authController.handleLogin)
routes.get('/profile',authMiddleware,requireRole('farmer','admin'),authController.handleProfile)
routes.post('/update',authMiddleware,requireRole('farmer','admin'),authController.handleUpdate)
routes.patch('/update',authMiddleware,requireRole('farmer','admin'),authController.handleUpdate)
routes.delete('/delete',authMiddleware,requireRole('farmer','admin'),authController.handleDelete)
routes.post('/create-otp',authController.handleOtpCreate)
routes.post('/verify-otp',authController.handleVerifyOtp)
routes.post('/logout',authMiddleware,requireRole('farmer','admin'),authController.handleLogout)
routes.get('/refresh',authController.handleRefreshToken)

module.exports = routes;
