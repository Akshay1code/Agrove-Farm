const { ObjectId } = require("mongodb");
const mongoose = require("mongoose");

const sessionSchema = new mongoose.Schema({
    session_id: {
        type: String,
        required: true,
        unique: true,
        index: true
    },
    user_id:ObjectId,
    ip:String,
    userAgent:String,
    refreshTokenHash:String,
    revoked:{
        default:false,
        type:Boolean
    },
    expiresAt: {
        type: Date,
        required: true,
        index: true
    },

    },{timestamps: true}
);

const Session = mongoose.model("Session", sessionSchema);

module.exports = Session;
