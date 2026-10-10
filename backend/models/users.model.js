const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true,
    },
    nickname: {
        type: String,
        trim: true,
        default: "",
    },
    username: {
        type: String,
        unique: true,
        trim: true,
    },
    location: {
        type: String,
        trim: true,
    },
    mobileNo: {
        type: String,
        required: true,
        unique: true,
        minlength: 10,
        maxlength: 10,
        trim: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true,
    },
    password: {
        type: String,
        required: true,
    },
    age: {
        type: Number,
        default: null,
    },
    dashboardTaskLimit: {
        type: Number,
        default: 5
    },
}, { timestamps: true }
);

const Users = mongoose.model("Users", userSchema);

module.exports = Users;