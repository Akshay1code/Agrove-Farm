const express = require('express');
const auth = require('../middlewares/auth.middleware.js');
const controller = require('../controllers/weather.controller.js');
const router = express.Router();
router.use(auth);
router.get('/search-location', controller.handleSearch);
router.get('/field/:fieldId', controller.handleField);
router.get('/farm/:farmId/advisories', controller.handleFarmAdvisories);
module.exports = router;
