const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    role: { type: String, enum: ['farmer', 'admin'], default: 'farmer' },
    name: String,
    nickname:String,
    username:String,
    location:String,
    mobileNo: {
            type: String,
            required: true,
            unique: true,
            minlength:10,
            maxlength:10
        },
    email: {
        type:String,
        unique:true
    },
    password: String,
    age: Number,
    profileImageUrl: String,
    profileImagePublicId: String,
    dashboardTaskLimit: {
        type: Number,
        default: 5
    },
    },{timestamps: true}
);

const Users = mongoose.model("Users", userSchema);

module.exports = Users;
