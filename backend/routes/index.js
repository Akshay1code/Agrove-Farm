let express = require('express')
const router = express.Router()


let auth = require('./auth.routes.js')

router.use('/auth',auth)

module.exports = router;