const bcrypt = require('bcrypt');
const Session = require('../../models/session.model');
const AppError = require('../../utils/AppError');
const crypto = require("crypto");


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
            refreshTokenHash: ""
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

module.exports={createSessionId,deleteSessionId,checkIfExists}