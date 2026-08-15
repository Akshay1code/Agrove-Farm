let authService = require('../services/auth.service.js')

let handleSignup = async (req,res)=>{
    let result = await authService.signupService(req.body,res)
    if(!result.status){
        res.status(400).json({
            msg:"Something went wrong"
        })
        return 
    }
    res.status(200).json({
        msg:"User Registered Successfully"
    })
}

module.exports ={handleSignup}