const express = require('express');
const multer = require('multer');
const auth = require('../middlewares/auth.middleware.js');
const requireRole = require('../middlewares/role.middleware.js');
const controller = require('../controllers/upload.controller.js');
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 10 * 1024 * 1024 }, fileFilter: (req, file, cb) => cb(null, ['image/jpeg', 'image/png', 'image/webp'].includes(file.mimetype)) });
const router = express.Router();
router.post('/image', auth, requireRole('farmer', 'admin'), upload.single('image'), controller.uploadImage);
module.exports = router;
