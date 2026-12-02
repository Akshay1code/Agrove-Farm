const measurementUnitService = require('../services/measurementUnit.service');

const handleGetUnits = async (req, res, next) => {
  try {
    const { category } = req.query;
    const { units, grouped } = await measurementUnitService.getUnitsGrouped(category);
    res.status(200).json({
      status: true,
      units,
      grouped,
    });
  } catch (err) {
    next(err);
  }
};

module.exports = { handleGetUnits };
