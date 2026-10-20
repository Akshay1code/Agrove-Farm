let express = require('express')
const router = express.Router()

let auth = require('./auth.routes.js')
let farm = require('./farm.routes.js')
let task = require('./task.routes.js')
let analytics = require('./analytics.routes.js')
let advisory = require('./advisory.routes.js')

router.use('/auth', auth)
router.use('/details', farm)
router.use('/tasks', task)
router.use('/analytics', analytics)
router.use('/advisory', advisory)

module.exports = router;
