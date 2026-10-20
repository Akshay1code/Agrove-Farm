const express = require("express");
const router = express.Router();
const advisoryController = require("../controllers/advisory.controller.js");

router.get("/meta", advisoryController.handleGetMetadata);
router.post("/seed", advisoryController.handleSeedAdvisory);
router.get("/", advisoryController.handleGetAdvisory);

module.exports = router;
