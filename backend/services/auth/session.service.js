const bcrypt = require('bcrypt');
const Session = require('../../models/session.model');
const AppError = require('../../utils/AppError');
const crypto = require("crypto");
const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000;


let checkIfExists=async(sessionId)=>{
    let isSession = await coll.findOne({_id:new ObjectId(sessionId)})
    if(!isSession){
        return false
    }
    return true
}

let createSessionId = async (req) => {
    let session_id = req.headers.session_id
    try {
        if(!req.headers.session_id){
           session_id = crypto.randomUUID();
        }
        const sessionData = {
            session_id,
            ip: req.ip,
            userAgent: req.headers["user-agent"],
            user_id: req.body._id,
            refreshTokenHash: "",
            expiresAt: new Date(Date.now() + SESSION_TTL_MS)
        };

        if (req.headers.refreshToken) {
            sessionData.refreshTokenHash = bcrypt.hashSync(
                req.headers.refreshToken,
                10
            );
        }

        await Session.updateOne(
            { session_id: session_id },
            { $set: sessionData },
            { upsert: true }
        );

        return session_id;
    }
    catch (error) {
        throw new AppError("Internal Server Error, 500");
    }
};

let deleteSessionId=async (session_id)=>{
     let result = await Session.deleteOne({session_id})
}

let findByUserId = async (user_id) => Session.find({ user_id })

// Refresh tokens are stored as hashes, so the JWT user id narrows the
// candidates and bcrypt verifies the presented token against each session.
let findValidByUserIdAndRefreshToken = async (user_id, refreshToken) => {
    const sessions = await Session.find({
        user_id,
        revoked: false,
        expiresAt: { $gt: new Date() },
        refreshTokenHash: { $exists: true, $ne: '' },
    });

    return sessions.find((item) => bcrypt.compareSync(refreshToken, item.refreshTokenHash)) || null;
}

let findActive = async (session_id) => Session.findOne({
    session_id,
    revoked: false,
    expiresAt: { $gt: new Date() }
})

module.exports={createSessionId,deleteSessionId,checkIfExists,findByUserId,findValidByUserIdAndRefreshToken,findActive}
