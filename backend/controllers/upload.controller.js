const crypto = require('crypto');
const cloudinary = require('../services/cloudinary.service.js');
const audit = require('../services/audit.service.js');
const uploadImage = async (req, res, next) => { try { if (!req.file) return res.status(400).json({ success: false, message: 'Image file is required' }); const result = await cloudinary.uploadImage(req.file.buffer, { folder: `agrove/${req.body.module || 'shared'}`, filename: crypto.randomUUID() }); audit.log({ req, action: 'IMAGE_UPLOAD', resourceType: req.body.module || 'Media', resourceId: result.publicId }); res.status(201).json({ status: true, result }); } catch (error) { next(error); } };
module.exports = { uploadImage };
