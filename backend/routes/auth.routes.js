let authController = require('../controllers/auth.controller.js')
let express = require('express')
let routes = express.Router()

routes.post('/signup',authController.handleSignup)

module.exports = routes;