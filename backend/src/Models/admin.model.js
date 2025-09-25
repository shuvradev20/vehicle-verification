import mongoose, { Schema } from "mongoose";
import mongooseAggregatePaginate from "mongoose-aggregate-paginate-v2";
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'

const adminSchema =new Schema({
    userName: {
        type: String,
        required: true,
        lowercase: true,
        unique: true,
        index: true,
        trim: true
    },
    fullName: {
        type: String,
        required: true,
        index: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        trim: true,
        unique: true,
        lowercase: true
    },
    image: {
        type: String,
        required: true
    },
    documentImage: {
        type: String,
        required: true
    },
    password: {
        type: String,
        required: true,
        trim: true
    },
    role: {
        type: String,
        enum: ['admin', 'superAdmin'],
        default: 'admin'
    },
    isDeletable: {
        type: Boolean,
        default: true
    },
    isActive: {
        type: Boolean,
        default: true
    },
    status: {
        type: String,
        enum: ['pending', 'approved', 'rejected'],
        default: 'pending'
    },
    refreshToken: {
        type: String
    },
    otp: {
        type: Number
    },             
    otpExpiry: {
        type: Date 
    }, 


}, {timestamps: true})


adminSchema.pre('save', async function(next) {
    if (!this.isModified('password')) return next()

    this.password = await bcrypt.hash(this.password, 10)  
    next()  
})

adminSchema.methods.isPasswordCorrect = async function(password) {
    return await bcrypt.compare(password, this.password)
}

adminSchema.methods.generateAccessToken = function() {
    return jwt.sign({
        _id: this._id,
        userName: this.userName,
        fullName: this.fullName,
        email: this.email
    },
    process.env.ACCESS_TOKEN_SECRET,{
        expiresIn: process.env.ACCESS_TOKEN_EXPIRY
    }
)
}

adminSchema.methods.generateRefreshToken = function() {
    return jwt.sign({
        _id: this._id,
    },
    process.env.REFRESH_TOKEN_SECRET,{
        expiresIn: process.env.REFRESH_TOKEN_EXPIRY
    }
)
}

adminSchema.plugin(mongooseAggregatePaginate)

export const Admin = mongoose.model("Admin", adminSchema)