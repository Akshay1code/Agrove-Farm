let farmService = require('../services/farm.service.js')
let Farm = require('../models/farm.model.js')
let { sendCsv } = require('../utils/exportCsv.util.js')
const AppError = require('../utils/AppError.js')
const audit = require('../services/audit.service.js')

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
        let farm = await farmService.getFarmService(req.user.id, req.query.farmId)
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

let handleGetFarms = async (req, res, next) => {
    try {
        const farms = await farmService.getFarmsService(req.user.id)
        res.status(200).json({ status: true, farms: farms.map((farm) => ({ _id: farm._id, farmName: farm.farmName, location: farm.location, fieldCount: farm.fields.length })) })
    } catch (err) { next(err) }
}

let handleAddField = async (req, res, next) => {
    try {
        let farm = await farmService.addFieldService(req.body, req.user.id, req.body.farmId)
        audit.log({ req, action: 'FIELD_CREATE', resourceType: 'Field' })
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
    try { res.status(200).json({ status: true, result: await farmService.updateFieldService(req.params.fieldId, req.body, req.user.id, req.body.farmId) }); audit.log({ req, action: 'FIELD_UPDATE', resourceType: 'Field', resourceId: req.params.fieldId, changes: Object.fromEntries(Object.keys(req.body || {}).map((key) => [key, '[changed]'])) }); } catch (err) { next(err); }
}

let handleDeleteField = async (req, res, next) => {
    try { res.status(200).json({ status: true, result: await farmService.deleteFieldService(req.params.fieldId, req.user.id, req.query.farmId) }); audit.log({ req, action: 'FIELD_DELETE', resourceType: 'Field', resourceId: req.params.fieldId }); } catch (err) { next(err); }
}
let handleDeleteFarm = async (req, res, next) => {
    try { const farm = await farmService.deleteFarmService(req.user.id, req.query.farmId); res.status(200).json({ status: true, msg: 'Farm and all fields deleted successfully', result: { deletedFields: farm.fields.length } }); } catch (err) { next(err); }
}
let handleUpdateFarm = async (req, res, next) => {
    try { res.status(200).json({ status: true, result: await farmService.updateFarmService(req.body, req.user.id, req.body.farmId) }); } catch (err) { next(err); }
}

let handleExportFields = async (req, res, next) => {
    try {
        const farm = await Farm.findOne({ user: req.user.id, ...(req.query.farmId ? { _id: req.query.farmId } : {}) });
        const rows = (farm?.fields || []).map((field) => ({ ...field.toObject(), farmName: farm.farmName, mainCrops: field.mainCrops.join(', ') }));
        if (!rows.length) throw new AppError('There is no field data available to export.', 404)
        sendCsv(res, `agrove-fields-${Date.now()}.csv`, [
            { header: 'Farm', key: 'farmName' }, { header: 'Field', key: 'fieldName' }, { header: 'Area', key: 'fieldArea' },
            { header: 'Unit', key: 'areaUnit' }, { header: 'Main Crops', key: 'mainCrops' }, { header: 'Soil', key: 'soilType' },
            { header: 'Planting Date', value: (row) => row.plantingDate ? new Date(row.plantingDate).toISOString().slice(0, 10) : '' },
        ], rows); audit.log({ req, action: 'EXPORT_FIELDS_CSV', resourceType: 'Farm', resourceId: req.user.id });
    } catch (err) { next(err); }
}

module.exports = { handleSetupFarm, handleGetFarm, handleGetFarms, handleAddField, handleUpdateField, handleDeleteField, handleDeleteFarm, handleUpdateFarm, handleExportFields }
