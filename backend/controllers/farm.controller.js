let farmService = require('../services/farm.service.js')
let Farm = require('../models/farm.model.js')
let { sendCsv } = require('../utils/exportCsv.util.js')

let handleSetupFarm = async (req, res, next) => {
    try {
        let farm = await farmService.setupFarmService(req.body, req.user.id)
        res.status(201).json({
            status: true,
            msg: "Farm details saved successfully"
        })
    }
    catch (err) {
        next(err)
    }
}

let handleGetFarm = async (req, res, next) => {
    try {
        let farm = await farmService.getFarmService(req.user.id)
        res.status(200).json({
            status: true,
            hasFarm: !!farm,
            result: farm
        })
    }
    catch (err) {
        next(err)
    }
}

let handleAddField = async (req, res, next) => {
    try {
        let farm = await farmService.addFieldService(req.body, req.user.id)
        res.status(201).json({
            status: true,
            msg: "Field added successfully",
            result: farm
        })
    }
    catch (err) {
        next(err)
    }
}

let handleUpdateField = async (req, res, next) => {
    try { res.status(200).json({ status: true, result: await farmService.updateFieldService(req.params.fieldId, req.body, req.user.id) }); } catch (err) { next(err); }
}

let handleDeleteField = async (req, res, next) => {
    try { res.status(200).json({ status: true, result: await farmService.deleteFieldService(req.params.fieldId, req.user.id) }); } catch (err) { next(err); }
}

let handleExportFields = async (req, res, next) => {
    try {
        const farm = await Farm.findOne({ user: req.user.id });
        const rows = (farm?.fields || []).map((field) => ({ ...field.toObject(), farmName: farm.farmName, mainCrops: field.mainCrops.join(', ') }));
        sendCsv(res, `agrove-fields-${Date.now()}.csv`, [
            { header: 'Farm', key: 'farmName' }, { header: 'Field', key: 'fieldName' }, { header: 'Area', key: 'fieldArea' },
            { header: 'Unit', key: 'areaUnit' }, { header: 'Main Crops', key: 'mainCrops' }, { header: 'Soil', key: 'soilType' },
            { header: 'Planting Date', value: (row) => row.plantingDate ? new Date(row.plantingDate).toISOString().slice(0, 10) : '' },
        ], rows);
    } catch (err) { next(err); }
}

module.exports = { handleSetupFarm, handleGetFarm, handleAddField, handleUpdateField, handleDeleteField, handleExportFields }
