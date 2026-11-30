const weather = require('../services/weather.service.js');
const handleSearch = async (req, res, next) => { try { res.json({ status: true, result: await weather.search(req.query.q, req.query.lang) }); } catch (error) { next(error); } };
const handleField = async (req, res, next) => { try { res.json({ status: true, result: await weather.getFieldWeather(req.user.id, req.params.fieldId) }); } catch (error) { next(error); } };
const handleFarmAdvisories = async (req, res, next) => { try { res.json({ status: true, result: await weather.getFarmWeatherAdvisories(req.user.id, req.params.farmId) }); } catch (error) { next(error); } };
module.exports = { handleSearch, handleField, handleFarmAdvisories };
