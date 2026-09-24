let analyticsService = require('../services/analytics.service.js')

let handleFetchByCropArea = async (req,res,next)=>{
    try {
        let payload = await analyticsService.fetchByCropAreaService(req.params.id)
        res.status(200).json({
            status:true,
            payload
        })
    }
    catch (err){
        next(err)
    }
}

module.exports ={handleFetchByCropArea}