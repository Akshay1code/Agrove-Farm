const express = require('express');
const measurementUnitController = require('../controllers/measurementUnit.controller');
const authMiddleware = require('../middlewares/auth.middleware');

const routes = express.Router();

routes.get('/', authMiddleware, measurementUnitController.handleGetUnits);

module.exports = routes;
