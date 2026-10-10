let Users = require('../../models/users.model.js')
let OTP = require('../../models/otp.model.js')
let sendOTPEmail = require('./email.service.js')
let bcrypt = require('bcrypt')
let jwt = require('./jwt.service.js')
const AppError = require("../../utils/AppError.js");
let session = require('./session.service.js')

function parseDuplicateKeyError(err) {
    if (err && err.code === 11000) {
        const keyPattern = err.keyPattern || {};
        const keyValue = err.keyValue || {};
        const keys = [...Object.keys(keyPattern), ...Object.keys(keyValue)];

        if (keys.includes('email') || (err.message && err.message.includes('email'))) {
            return new AppError("Email already exists", 409);
        }
        if (keys.includes('mobileNo') || (err.message && err.message.includes('mobileNo'))) {
            return new AppError("Mobile number already exists", 409);
        }
        if (keys.includes('username') || (err.message && err.message.includes('username'))) {
            return new AppError("Username already exists", 409);
        }
        if (keys.includes('nickname') || (err.message && err.message.includes('nickname'))) {
            return new AppError("Nickname already exists", 409);
        }
        if (keys.length > 0) {
            return new AppError(`${keys[0]} already exists`, 409);
        }
        return new AppError("User already exists", 409);
    }
    return null;
}

let signupService = async (data) => {
    if (!data) {
        throw new AppError("Registration details are required", 400);
    }

    const name = data.name ? String(data.name).trim() : '';
    const email = data.email ? String(data.email).trim().toLowerCase() : '';
    const mobileNo = data.mobileNo ? String(data.mobileNo).replace(/\s+/g, '').trim() : '';
    const password = data.password ? String(data.password) : '';
    const nickname = data.nickname ? String(data.nickname).trim() : '';
    const location = data.location ? String(data.location).trim() : '';
    const requestedUsername = data.username ? String(data.username).trim() : '';

    if (!name) {
        throw new AppError("Name is required", 400);
    }
    if (!email) {
        throw new AppError("Email is required", 400);
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        throw new AppError("Invalid email address", 400);
    }
    if (!mobileNo) {
        throw new AppError("Mobile number is required", 400);
    }
    if (!/^\d{10}$/.test(mobileNo)) {
        throw new AppError("Mobile number must be a valid 10-digit number", 400);
    }
    if (!password) {
        throw new AppError("Password is required", 400);
    }
    if (password.length < 6) {
        throw new AppError("Password must be at least 6 characters", 400);
    }

    try {
        // Pre-checks for duplicate unique fields
        const existingEmail = await Users.findOne({ email });
        if (existingEmail) {
            throw new AppError("Email already exists", 409);
        }

        const existingMobile = await Users.findOne({ mobileNo });
        if (existingMobile) {
            throw new AppError("Mobile number already exists", 409);
        }

        let finalUsername = '';
        if (requestedUsername) {
            const existingUsername = await Users.findOne({ username: requestedUsername });
            if (existingUsername) {
                throw new AppError("Username already exists", 409);
            }
            finalUsername = requestedUsername;
        } else {
            const baseName = (nickname || name || 'farmer')
                .toLowerCase()
                .replace(/[^a-z0-9]/g, '_')
                .replace(/^_+|_+$/g, '') || 'farmer';

            let attempts = 0;
            while (attempts < 10) {
                const candidate = `${baseName}_${Math.floor(1000 + Math.random() * 9000)}`;
                const existingCandidate = await Users.findOne({ username: candidate });
                if (!existingCandidate) {
                    finalUsername = candidate;
                    break;
                }
                attempts++;
            }
            if (!finalUsername) {
                finalUsername = `${baseName}_${Date.now().toString().slice(-4)}`;
            }
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        let age = null;
        if (data.age !== undefined && data.age !== null && data.age !== '') {
            const parsedAge = Number(data.age);
            if (!isNaN(parsedAge)) {
                age = parsedAge;
            }
        }

        const newUser = new Users({
            name,
            nickname,
            username: finalUsername,
            location,
            mobileNo,
            email,
            password: hashedPassword,
            age,
            dashboardTaskLimit: data.dashboardTaskLimit || 5,
        });

        await newUser.save();
        return { status: true, username: finalUsername };
    } catch (err) {
        if (err instanceof AppError) {
            throw err;
        }
        const duplicateErr = parseDuplicateKeyError(err);
        if (duplicateErr) {
            throw duplicateErr;
        }
        if (err.name === 'ValidationError') {
            const firstMsg = Object.values(err.errors)[0]?.message || "Validation failed";
            throw new AppError(firstMsg, 400);
        }
        console.error("Unable to create user in database:", err.message);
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
        throw new AppError("Passowrd Incorrect",400)
    }
    
    req.body._id = user._id
    const session_id = await session.createSessionId(req)
    let payload =  jwt.createTokens(user._id,session_id)
    req.headers.refreshToken = payload.refreshtoken
    req.headers.session_id = session_id
    await session.createSessionId(req)
    return payload;

}

let updateService = async (data,id)=>{
    if(! /^\$2[aby]?\$\d{2}\$/.test(data.password)){
        data.password= bcrypt.hashSync(data.password,10)
    }
    await Users.updateOne({_id:id},{$set:data})
    return
}

let deleteService = async (id)=>{
    await Users.deleteOne({_id:id})
    return
}

let profileService = async (id)=>{
    return await Users.findById(id)   
}

let otpCreateService= async (req)=>{
    let {email} = req.body;
    if (!email) throw new AppError("Email is required", 400);
    const trimmedEmail = email.trim().toLowerCase();
    const existing = await Users.findOne({ email: trimmedEmail });
    if (existing) {
        throw new AppError("Email already exists", 409);
    }
    let data = {
        email: trimmedEmail,
        otp: Math.floor(100000 + Math.random()*900000),
        expiresAt: Date.now() + 5*60*1000
    };
    await OTP.updateOne({ email: trimmedEmail }, { $set: data }, { upsert: true });
    await sendOTPEmail(data);
}

let verifyOtpService = async (req)=>{
    let {email, otp} = req.body;
    if (!email || !otp) throw new AppError("Email and OTP are required", 400);
    const trimmedEmail = email.trim().toLowerCase();
    let data = await OTP.findOne({ email: trimmedEmail });
    if (!data) {
        throw new AppError("No OTP requested for this email", 400);
    }
    if (Date.now() > data.expiresAt) {
        await OTP.deleteOne({ email: trimmedEmail });
        throw new AppError("OTP Expired Please Try Again", 410);
    }
    if (String(data.otp) !== String(otp).trim()) {
        throw new AppError("OTP doesn't Match", 401);
    }
    await OTP.deleteOne({ email: trimmedEmail });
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

    const sessions = await session.findByUserId(payload.id)
    const currentSession = sessions.find((item) =>
        !item.revoked && item.expiresAt > new Date() && item.refreshTokenHash && bcrypt.compareSync(refreshToken, item.refreshTokenHash)
    )

    if(!currentSession) throw new AppError("Refresh session is invalid",401)
    return { token: jwt.createAccessToken(payload.id, currentSession.session_id) }
}

module.exports = {signupService,loginService,updateService,deleteService,profileService,otpCreateService,verifyOtpService,logoutService,refreshService}
