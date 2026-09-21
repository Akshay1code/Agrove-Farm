let express = require('express')
const router = express.Router()

let auth = require('./auth.routes.js')
let farm = require('./farm.routes.js')
let task = require('./task.routes.js')

router.use('/auth', auth)
router.use('/details', farm)
router.use('/tasks', task)

module.exports = router;