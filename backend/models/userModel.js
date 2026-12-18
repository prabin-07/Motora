const mongoose = require('mongoose')
const userSchema = mongoose.Schema({
    username:         { type: String, required: true, trim: true, maxlength: 60 },
    useremail:        { type: String, required: true, unique: true, lowercase: true, trim: true },
    userpass: { type: String, required: true },
    role:         { type: String, enum: ['user', 'admin'], default: 'user' },
    isBlocked:    { type: Boolean, default: false },
    tokenVersion: { type: Number, default: 0 },
    lastLoginAt:  Date,
}, { timestamps: true })

module.exports=mongoose.model("User",userSchema)