let jwt = require('jsonwebtoken')
const SECRET = process.env.JWT_SECRET
const AppError = require("../../utils/AppError");

let createTokens = (id,session_id)=>{
   try{
         let refreshtoken = jwt.sign({id},SECRET,{
            expiresIn : "7d",
        })

        let accesstoken = jwt.sign({id,session_id},SECRET,{
            expiresIn : "15m",
        })

        return {refreshtoken,accesstoken}
   }
   catch(err){
        throw new AppError("Server Error",500)
   }
}

let verifyRefreshToken = (token)=> jwt.verify(token, SECRET)

let createAccessToken = (id, session_id)=> jwt.sign({ id, session_id }, SECRET, {
   expiresIn: "15m",
})

module.exports= {createTokens, verifyRefreshToken, createAccessToken}
