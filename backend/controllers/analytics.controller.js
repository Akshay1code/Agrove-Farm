let analyticsService = require('../services/analytics.service.js')
const send = (res, result) => res.status(200).json({ status: true, result });

let handleFetchByCropArea = async (req,res,next)=>{
    try {
        let payload = await analyticsService.fetchByCropAreaService(req.user.id, req.query.farmId, req.query.unit)
        res.status(200).json({
            status:true,
            payload
        })
    }
    catch (err){
        next(err)
    }
}

const handleAdminStats = async (req, res, next) => { try { send(res, await analyticsService.fetchAdminStatsService(req.query.date)); } catch (err) { next(err); } };
const handleAuditLogs = async (req, res, next) => { try { send(res, await analyticsService.fetchAuditLogsService(req.query)); } catch (err) { next(err); } };
module.exports ={handleFetchByCropArea, handleAdminStats, handleAuditLogs}
