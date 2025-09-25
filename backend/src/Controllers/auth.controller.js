import { asyncHandler } from '../Utils/asyncHandler.js';
import { Admin } from '../Models/admin.model.js';
import { ApiError } from '../Utils/ApiError.js';
import { ApiResponse } from '../Utils/ApiResponse.js';
import { sendMail } from '../Utils/mail.js';
import jwt from 'jsonwebtoken';

const sendOtp = asyncHandler(async (req, res) => {
    const { email } = req.body;

    if (!email) throw new ApiError(400, "Email is required");

    const admin = await Admin.findOne({ email });
    if (!admin) throw new ApiError(404, "Admin not found");

    const otp = Math.floor(10000 + Math.random() * 90000);

    admin.otp = otp;
    admin.otpExpiry = Date.now() + 30 * 1000;
    await admin.save({ validateBeforeSave: false });

   await sendMail({
    to: admin.email,
    subject: "Your Bike Verification OTP",
    html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 8px;">
            <div style="text-align: center; margin-bottom: 20px;">
                <h2 style="color: #326083;">BikeVerify</h2>
            </div>
            <p style="color: #000000;">Your one-time verification code:</p>
            <h1 style="text-align: center; font-size: 24px; margin: 20px 0; color: #000033;">${otp}</h1>
            <p style="text-align: center; color: #6c757d;">
                This code expires in 30 seconds. If you did not request this, please ignore this email.
            </p>
            <hr style="margin: 20px 0; border: none; border-top: 1px solid #e0e0e0;" />
            <p style="font-size: 12px; color: #adb5bd; text-align: center;">
                This message was sent from BikeVerify.
            </p>
        </div>`
    });

    return res
     .status(200)
     .json(new ApiResponse(200, null, "OTP sent to email"));
})

const verifyOtp = asyncHandler(async (req, res) => {
    const { email, otp } = req.body;

    if (!email || !otp) throw new ApiError(400, "Email and OTP are required");

    const admin = await Admin.findOne({ email });
    if (!admin) throw new ApiError(404, "Admin not found");

    if (!admin.otp || !admin.otpExpiry) throw new ApiError(400, "OTP not requested");

    if (admin.otpExpiry < Date.now()) throw new ApiError(400, "OTP expired");

    if (parseInt(otp) !== admin.otp) throw new ApiError(400, "Invalid OTP");

    const tempToken = jwt.sign(
        { adminId: admin._id },
        process.env.ACCESS_TOKEN_SECRET,
        { expiresIn: '5m' }
    );

    admin.otp = null;
    admin.otpExpiry = null;
    await admin.save({ validateBeforeSave: false });

    return res
     .status(200)
     .json(new ApiResponse(200, { tempToken }, "OTP verified successfully"));
});

const resetPassword = asyncHandler(async (req, res) => {
    const { tempToken, newPassword, confirmPassword } = req.body;

    if (!tempToken || !newPassword || !confirmPassword) 
        throw new ApiError(400, "All fields are required");

    if (newPassword !== confirmPassword)
        throw new ApiError(400, "Passwords do not match");

    let decoded;
    try {
        decoded = jwt.verify(tempToken, process.env.ACCESS_TOKEN_SECRET);
    } catch (err) {
        throw new ApiError(401, "Invalid or expired token");
    }

    const admin = await Admin.findById(decoded.adminId);
    if (!admin) throw new ApiError(404, "Admin not found");

    admin.password = newPassword;
    await admin.save({ validateBeforeSave: false });

    return res
     .status(200)
     .json(new ApiResponse(200, null, "Password reset successfully"));
});

export {
    sendOtp,
    verifyOtp,
    resetPassword
};
