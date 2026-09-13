let jwt = require('jsonwebtoken')
const SECRET = process.env.JWT_SECRET
const AppError = require("../utils/AppError");

let verifytoken = (req,res,next)=>{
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
        req.user = decoded
        next()
    }
    catch(err){
        next(new AppError("Unauthorised Person",400))
    }
}

module.exports = verifytoken;
