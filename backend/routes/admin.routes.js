const express = require('express');
const router = express.Router();
const auth = require('../middlewares/auth.middleware.js');
const requireRole = require('../middlewares/role.middleware.js');
const controller = require('../controllers/audit.controller.js');
router.use(auth, requireRole('admin'));
router.get('/audit-logs', controller.list);
router.get('/audit-logs/:id', controller.get);
module.exports = router;
