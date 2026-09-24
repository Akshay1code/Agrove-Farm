let jwt = require('jsonwebtoken')
let session = require('../services/auth/session.service.js')
const SECRET = process.env.JWT_SECRET
const AppError = require("../utils/AppError");

let verifytoken = async (req,res,next)=>{
    try{
        let token = req.headers.authorization
        if(!token){
            return next(new AppError("Unauthorised Person",401))
        }
        
        token = token.split(" ")[1]
        const decoded = jwt.verify(token,SECRET)
        if(!decoded){
            return next(new AppError("Unauthorised Person",401))
        }
        if(!decoded.session_id || !await session.findActive(decoded.session_id)) {
            return next(new AppError("Session expired",401))
        }
        req.user = decoded
        next()
    }
    catch(err){
        next(new AppError("Unauthorised Person",400))
    }
}

module.exports = verifytoken;
