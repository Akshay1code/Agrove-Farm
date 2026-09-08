let farmService = require('../services/farm.service.js')

let handleSetupFarm = async (req, res, next) => {
    try {
        let farm = await farmService.setupFarmService(req.body, req.user.id)
        res.status(201).json({
            status: true,
            msg: "Farm details saved successfully",
            result: farm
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

module.exports = { handleSetupFarm, handleGetFarm, handleAddField }