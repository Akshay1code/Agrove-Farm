let authService = require('../services/auth/auth.service.js')

let handleSignup = async (req,res,next)=>{
    try {
        let result = await authService.signupService(req.body)
        res.status(201).json({
            success: true,
            msg: "User Registered Successfully",
            username: result.username
        })
    }
    catch (err){
        next(err)
    }
}

let handleLogin = async (req,res,next)=>{
    try{
        let result = await authService.loginService(req)
        res.cookie("refreshToken", result.refreshtoken, {
            httpOnly: true,
            secure: true,
            sameSite: "strict",
        });

        res.status(200).json({
            msg:"User Registered Successfully",
            token:result.accesstoken
        })
    }
    catch(err){
        next(err)
    }
}

let handleUpdate = async (req,res,next)=>{
    try{
        await authService.updateService(req.body,req.user.id)
        res.status(200).json({
            status:true,
            msg:"Profile Updated Successfully"
        })
    }
    catch(err){
        next(err)
    }
}

let handleDelete = async (req,res,next)=>{
    try{
        await authService.deleteService(req.user.id)
        res.status(200).json({
            status:true,
            msg:"Profile Deleted Successfully"
        })
    }
    catch(err){
        next(err)
    }
}

let handleProfile = async (req,res,next)=>{
    try{
        let data = await authService.profileService(req.user.id)
        res.status(200).json({
            status:true,
            result:data
        })    
    }
    catch(err){
        console.log("Yaha pe aaya tha")
        next(err)
    }
}

let handleOtpCreate = async (req,res,next)=>{
    try{
        await authService.otpCreateService(req)
        res.status(200).json({
            status:true,
            msg:"Email Sent Successfully"
        })
    }
    catch(err){
        next(err)
    }
}

let handleVerifyOtp = async (req,res,next)=>{
    try{
        let result = await authService.verifyOtpService(req)
        res.status(200).json({
            status:true,
            msg:"OTP Verfied Successfully"
        })
    }
    catch(err){
        next(err)
    }
}

let handleLogout = async(req,res,next)=>{
    try{
        let result = await authService.logoutService(req)
        res.clearCookie("refreshToken", {
        httpOnly: true,
        secure: true,
        sameSite: "none"
    });
        res.status(200).json({
            status:true,
            msg:"Logout Successfull"
        })
    }
    catch(err){
        next(err)
    }
}

let handleRefreshToken = async (req,res,next)=>{
    try {
        const cookies = Object.fromEntries((req.headers.cookie || '').split(';').filter(Boolean).map((part) => {
            const [name, ...value] = part.trim().split('=')
            return [name, decodeURIComponent(value.join('='))]
        }))
        let result = await authService.refreshService(cookies.refreshToken)
        res.status(200).json({ status:true, token:result.token })
    } catch(err) {
        next(err)
    }
}

module.exports ={handleSignup,handleLogin,handleUpdate,handleDelete,handleProfile,handleOtpCreate,handleVerifyOtp,handleLogout,handleRefreshToken}
