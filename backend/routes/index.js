let express = require('express')
const router = express.Router()

let auth = require('./auth.routes.js')
let farm = require('./farm.routes.js')
let task = require('./task.routes.js')
let analytics = require('./analytics.routes.js')
let advisory = require('./advisory.routes.js')
let admin = require('./admin.routes.js')
let uploads = require('./upload.routes.js')
let weather = require('./weather.routes.js')
let units = require('./measurementUnit.routes.js')

router.use('/auth', auth)
router.use('/details', farm)
router.use('/tasks', task)
router.use('/analytics', analytics)
router.use('/advisory', advisory)
router.use('/admin', admin)
router.use('/uploads', uploads)
router.use('/weather', weather)
router.use('/units', units)

module.exports = router;
