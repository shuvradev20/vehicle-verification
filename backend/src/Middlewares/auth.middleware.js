import { Admin } from "../Models/admin.model.js";
import { asyncHandler } from "../Utils/asyncHandler.js";
import jwt from 'jsonwebtoken'
import { ApiError } from "../Utils/ApiError.js";


export const verifyJwt = asyncHandler(async(req, res, next) => {
    try {
        const token = req.cookies?.accessToken || req.headers["Authorization"]?.replace("Bearer ", "")
    
        if (!token) {
            throw new ApiError(401, "unauthorized request")
        }
    
        const decodedToken = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET)
        const admin = await Admin.findById(decodedToken?._id).select("-password -refreshToken")
    
        if (!admin) {
            throw new ApiError(401, "Invalid access token")
        }
    
        req.admin = admin
        next()

    } catch (error) {
        throw new ApiError(401, error?.message || "Invalid access token")
    }
})