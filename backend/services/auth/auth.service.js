let Users = require('../../models/users.model.js')
let OTP = require('../../models/otp.model.js')
let { sendOTPEmail, sendUsernameEmail } = require('./email.service.js')
let bcrypt = require('bcrypt')
let jwt = require('./jwt.service.js')
let crypto = require('crypto')
const AppError = require("../../utils/AppError.js");
let session = require('./session.service.js')

let signupService = async (data)=>{
    try{
        const { name, nickname, location, mobileNo, email, password, age } = data || {};
        if (!nickname || !email || !password || !mobileNo) throw new AppError('Required signup fields are missing', 400);
        const username = `${nickname}_${crypto.randomInt(1000, 10000)}`;
        const users = new Users({ name, nickname, location, mobileNo, email, age, username, password: bcrypt.hashSync(password,10) });
        await users.save()
        await sendUsernameEmail({ name, email, username })
        return {status :true, username}
    }
    catch(err){
        if (err.code === 11000) {
            throw new AppError("User already exists", 409);
        }
        throw new AppError("Unable to create user", 500);
    }
}

let loginService = async (req)=>{
    let {username,password} = req.body
    let user = await Users.findOne({username:username})
    if(!user){
        throw new AppError("Username not found",400)
    }
    if(!bcrypt.compareSync(password,user.password)){
        throw new AppError("Password incorrect",400)
    }
    
    req.body._id = user._id
    const session_id = crypto.randomUUID()
    req.headers.session_id = session_id
    let payload =  jwt.createTokens(user._id,session_id)
    req.headers.refreshToken = payload.refreshtoken
    await session.createSessionId(req)
    return payload;

}

let updateService = async (data,id)=>{
    const allowed = ['name', 'nickname', 'location', 'mobileNo', 'email', 'age', 'username', 'profileImageUrl', 'profileImagePublicId'];
    const update = Object.fromEntries(allowed.filter((key) => data[key] !== undefined).map((key) => [key, data[key]]));
    if (data.password) { if (String(data.password).length < 8) throw new AppError('Password must be at least 8 characters', 400); update.password = bcrypt.hashSync(data.password, 10); }
    try { await Users.updateOne({_id:id},{$set:update}) } catch (error) { if (error.code === 11000) throw new AppError('Username or email is already in use', 409); throw error; }
    return
}

let deleteService = async (id)=>{
    await Users.deleteOne({_id:id})
    return
}

let profileService = async (id)=>{
    return await Users.findById(id).select('-password')
}

let otpCreateService = async (req)=>{
    let {email} = req.body
    if (!email) {
        throw new AppError("Email is required", 400)
    }
    let data = {
        email: email,
        otp: String(crypto.randomInt(100000, 1000000)),
        expiresAt: Date.now() + 5*60*1000
    }
    await OTP.updateOne({email}, {$set:data}, {upsert:true})
    await sendOTPEmail(data)
}

let verifyOtpService = async (req)=>{
    let {email,otp} = req.body
    if (!email || !otp) {
        throw new AppError("Email and OTP are required", 400)
    }
    let data = await OTP.findOne({email:email})
    if (!data) {
        throw new AppError("No OTP found or it has expired. Please request a new one.", 400)
    }
    if(Date.now() > new Date(data.expiresAt).getTime()){
        await OTP.deleteOne({email:email})
        throw new AppError("OTP Expired Please Try Again",410)
    }
    if(String(data.otp) !== String(otp)){
         throw new AppError("OTP doesn't Match",401)
    }
    await OTP.deleteOne({email:email})  
}

let logoutService = async (req)=>{
    await session.deleteSessionId(req.user.session_id)
}

let refreshService = async (refreshToken)=>{
    if(!refreshToken) throw new AppError("Refresh token missing",401)

    let payload
    try {
        payload = jwt.verifyRefreshToken(refreshToken)
    } catch (err) {
        throw new AppError("Refresh token expired or invalid",401)
    }

    // The refresh JWT identifies the user. The session record then identifies
    // the active login and proves that this exact refresh token belongs to it.
    const currentSession = await session.findValidByUserIdAndRefreshToken(payload.id, refreshToken)

    if(!currentSession) throw new AppError("Refresh session is invalid",401)
    return { token: jwt.createAccessToken(payload.id, currentSession.session_id) }
}

module.exports = {signupService,loginService,updateService,deleteService,profileService,otpCreateService,verifyOtpService,logoutService,refreshService}
