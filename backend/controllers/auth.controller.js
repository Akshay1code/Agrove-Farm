let authService = require('../services/auth/auth.service.js')
const auditService = require('../services/audit.service.js')

let handleSignup = async (req,res,next)=>{
    try {
        let result = await authService.signupService(req.body)
        auditService.log({ req, action: 'USER_SIGNUP', resourceType: 'User', resourceId: result.username })
        res.status(200).json({
            msg:"Login successful",
            username:result.username
        })
    }
    catch (err){
        next(err)
    }
}

let handleLogin = async (req,res,next)=>{
    try{
        req.auditUsername = req.body?.username
        let result = await authService.loginService(req)
        auditService.log({ req, action: 'LOGIN_SUCCESS', resourceType: 'User', resourceId: req.body._id })
        const cookieSameSite = process.env.COOKIE_SAME_SITE || (process.env.NODE_ENV === 'production' ? 'none' : 'lax')
        res.cookie("refreshToken", result.refreshtoken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: cookieSameSite,
            maxAge: 7 * 24 * 60 * 60 * 1000,
        });

        res.status(200).json({
            msg:"User Registered Successfully",
            token:result.accesstoken
        })
    }
    catch(err){
        auditService.log({ req, action: 'LOGIN_FAILED', resourceType: 'User', outcome: 'failed', reason: err.message })
        next(err)
    }
}

let handleUpdate = async (req,res,next)=>{
    try{
        await authService.updateService(req.body,req.user.id)
        const profile = await authService.profileService(req.user.id)
        auditService.log({ req, action: req.user.role === 'admin' ? 'ADMIN_PROFILE_UPDATE' : 'PROFILE_UPDATE', resourceType: 'User', resourceId: req.user.id, changes: Object.fromEntries(Object.keys(req.body || {}).map((key) => [key, '[changed]'])) })
        res.status(200).json({
            status:true,
            msg:"Profile Updated Successfully",
            result: profile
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
        next(err)
    }
}

let handleOtpCreate = async (req,res,next)=>{
    try{
        await authService.otpCreateService(req)
        auditService.log({ req, action: 'OTP_REQUEST', resourceType: 'User', changes: { email: 'requested' } })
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
        auditService.log({ req, action: 'OTP_VERIFY', resourceType: 'User', outcome: 'success' })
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
        auditService.log({ req, action: 'LOGOUT', resourceType: 'Session', resourceId: req.user.session_id })
        const cookieSameSite = process.env.COOKIE_SAME_SITE || (process.env.NODE_ENV === 'production' ? 'none' : 'lax')
        res.clearCookie("refreshToken", {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: cookieSameSite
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
