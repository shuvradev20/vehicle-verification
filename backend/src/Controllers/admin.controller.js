import {asyncHandler} from '../Utils/asyncHandler.js'
import {Admin} from '../Models/admin.model.js'
import {ApiError} from '../Utils/ApiError.js'
import {ApiResponse} from '../Utils/ApiResponse.js'
import { uploadOnCloudinary } from '../Utils/cloudinary.js'
import jwt from 'jsonwebtoken'
import { VehicleOwner } from '../Models/VehicleOwner.model.js'
import { sendMail } from "../Utils/mail.js";


const generateAccessAndRefreshTokens = async (userId) => {
    try {
        const admin = await Admin.findById(userId)

        if (!admin) {
            throw new ApiError(400, "admin is missing")
        }

        const accessToken = admin.generateAccessToken()
        const refreshToken = admin.generateRefreshToken()

        admin.refreshToken = refreshToken
        await admin.save({validateBeforeSave: false})

        return {accessToken, refreshToken}

    } catch (error) {
        throw new ApiError(500, "something went wrong while generating access and refresh token")
    }
}

const registerAdmin = asyncHandler(async(req, res) => {
    const {userName, fullName, email, password} = req.body

    if([userName, fullName, email, password].some((field) => field?.trim() === "")){
        throw new ApiError(409, "All fields are required")
    }

    const existedAdmin = await Admin.findOne({
        $or: [{userName}, {email}]
    })

    if(existedAdmin) {
        throw new ApiError(409, "username or email is already exist")
    }

    const imageLocalFile = req.files?.image[0].path
    const documentImageLocalFile = req.files?.documentImage[0].path


    if(!imageLocalFile){
        throw new ApiError(400, "ImageLocal field is missing")
    }

    if(!documentImageLocalFile){
        throw new ApiError(400, "documentImage Local field is missing")
    }

    const image = await uploadOnCloudinary(imageLocalFile)

    const documentImage = await uploadOnCloudinary(documentImageLocalFile)

    if (!image) {
        throw new ApiError(400, "Image file is missing in cloudinary")
    }

    if (!documentImage) {
        throw new ApiError(400, "documentImage file is missing in cloudinary")
    }

    const admin = await Admin.create({
        userName: userName.toLowerCase(),
        fullName, 
        email: email.toLowerCase(),
        password, 
        image: image.url,
        documentImage: documentImage.url
    })

    const createdAdmin = await Admin.findById(admin._id).select("-password -refreshToken")

    if (!createdAdmin) {
        throw new ApiError(500, "something went wrong when registering the user")
    }

    return res
    .status(201)
    .json(new ApiResponse(201, createdAdmin, "Registration successful. Please wait for admin approval."))

})

const loginAdmin = asyncHandler(async (req, res) => {
  const { userName, email, password } = req.body

  if (!userName && !email) {
    throw new ApiError(400, "userName or email is required")
  }

  const admin = await Admin.findOne({
    $or: [{ userName }, { email }]
  })

  if (!admin) {
    throw new ApiError(409, "Admin does not exist")
  }

  if (admin.status === "pending") {
    throw new ApiError(400, "admin is not verified yet")
  }

  const isPasswordValid = await admin.isPasswordCorrect(password)

  if (!isPasswordValid) {
    throw new ApiError(400, "password is invalid")
  }

  const { accessToken, refreshToken } = await generateAccessAndRefreshTokens(admin._id)

  const loggedInAdmin = await Admin.findById(admin._id).select("-password -refreshToken")

  const options = {
    httpOnly: true,
    secure: false,
    // sameSite: "strict"
  };

  return res
    .status(200)
    .cookie("accessToken", accessToken, options)
    .cookie("refreshToken", refreshToken, options)
    .json(
      new ApiResponse(
        200,
        {
          admin: loggedInAdmin,
          accessToken,
        },
        "admin login successfully"
      )
    )
})

const logoutAdmin = asyncHandler(async(req, res) => {
  await Admin.findByIdAndUpdate(
    req.admin._id,
    {
      $unset: {
        refreshToken: 1
      }
    },
    {
      new: true
    }
  )

  const options = {
    httpOnly: true,
    secure: false
  }

  return res
  .status(200)
  .clearCookie("accessToken", options)
  .clearCookie("refreshToken", options)
  .json(new ApiResponse(200, {}, "Admin logout successful"))
})

const getCurrentAdmin = asyncHandler(async (req, res) => {
  if (!req.admin?._id) {
    throw new ApiError(401, "Unauthorized admin, admin not found");
  }

  const fullAdmin = await Admin.findById(req.admin._id).select("-password -accessToken -refreshToken");
  if (!fullAdmin) {
    throw new ApiError(404, "Admin not found");
  }

  return res.status(200).json(
    new ApiResponse(200, fullAdmin, "Current admin fetched successfully")
  );
})

const refreshAccessToken = asyncHandler(async(req, res) => {
  const incomingRefreshToken = req.cookies.refreshToken

  if(!incomingRefreshToken) {
    throw new ApiError(401, "unauthorized token")
  }

  try {
    const decodedToken = jwt.verify(incomingRefreshToken, process.env.REFRESH_TOKEN_SECRET)
  
    const admin = await Admin.findById(decodedToken?._id)
  
    if (!admin) {
      throw new ApiError(401, "Invalid Refresh token")
    }
  
    if(incomingRefreshToken !== admin.refreshToken){
      throw new ApiError(401, "refresh token is expired or used")
    }
  
    const {accessToken, refreshToken} = await generateAccessAndRefreshTokens(admin._id)
  
    const options = {
      httpOnly: true,
      secure: false,
      // sameSite: "strict",
    }
  
    return res
    .status(200)
    .cookie("accessToken", accessToken, options)
    .cookie("refreshToken", refreshToken, options)
    .json(new ApiResponse(200, {accessToken: accessToken}, "new accessToken and refreshToken generated"))

  } catch (error) {
    throw new ApiError(401, error?.message || "Invalid Refresh Token")
  }

})

const getPendingAdmins = asyncHandler( async (req, res) => {
  const page = parseInt(req.query.page) || 1
  const limit = parseInt(req.query.limit) || 10

  const skip = (page - 1) * limit

  const total = await Admin.countDocuments({status: "pending"})

  const pendingAdmins = await Admin.find({status: "pending"})
                        .select("-password -refreshToken")
                        .skip(skip)
                        .limit(limit)

  const pagination = {
    totalPendingAdmins: total,
    totalPages: Math.ceil(total / limit),
    currentPage: page,
  }

  return res
  .status(201)
  .json(new ApiResponse(201, {pendingAdmins, pagination}, "pending admins fetchend successfully"))
})

const changeCurrentPassword = asyncHandler(async(req, res) => {
  const {newPassword, oldPassword} = req.body

  if (!newPassword || !oldPassword) {
  throw new ApiError(400, "Both old and new passwords are required");
  }

  const admin = await Admin.findById(req.admin?._id)

  const isPasswordValid =await admin.isPasswordCorrect(oldPassword)

  if (!isPasswordValid) {
    throw new ApiError(401, "password is invalid")
  }

  admin.password = newPassword
  await admin.save({validateBeforeSave: false})

  return res
  .status(200)
  .json(new ApiResponse(200, {}, "password changed successfully"))
})

const approveAdmin = asyncHandler(async (req, res) => {
  const { adminId } = req.params;

  if (!adminId) {
    throw new ApiError(401, "admin id not found from frontend");
  }

  const admin = await Admin.findById(adminId);

  if (!admin) {
    throw new ApiError(401, "admin not found");
  }

  if (admin.status === "approved") {
    throw new ApiError(400, "admin is already approved");
  }

  admin.status = "approved";
  await admin.save({ validateBeforeSave: true })

await sendMail({
  to: admin.email,
  subject: "Admin Account Approved",
  html: `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 8px;">
      <div style="text-align: center; margin-bottom: 20px;">
        <h2 style="color: #326083;">BikeVerify</h2>
      </div>
      <p>Hi <strong>${admin.userName}</strong>,</p>
      <p>Your Vehicle registration has been <strong>approved</strong>. You can now sign in and use the verification system.</p>
      <div style="text-align: center; margin: 20px 0;">
        <a href="http://localhost:5173/sign-in" style="display: inline-block; padding: 10px 20px; background-color: #326083; color: white; text-decoration: none; border-radius: 4px;">Sign In</a>
      </div>
      <p style="text-align: center; color: #6c757d;">
        If you did not request this, please ignore this email.
      </p>
      <hr style="margin: 20px 0; border: none; border-top: 1px solid #e0e0e0;" />
      <p style="font-size: 12px; color: #adb5bd; text-align: center;">
        This message was sent from BikeVerify.
      </p>
    </div>
  `
});


  return res
    .status(200)
    .json(new ApiResponse(200, admin, "admin approved successfully & mail sent"));
});

const rejectAdmin = asyncHandler(async(req, res) => {
  const {adminId} = req.params

  if (!adminId) {
    throw new ApiError(401, "admin id not found")
  }

  const admin = await Admin.findById(adminId)

  if (!admin) {
    throw new ApiError(404, "Admin not found");
  }

  await Admin.findByIdAndDelete(adminId);

  return res
  .status(200)
  .json(new ApiResponse(200, null, "admin reject and delete successfully"))
})

const getApprovedAdmins = asyncHandler(async(req, res) => { 
  const approvedAdmins = await Admin.find({status: "approved"}).select("-password -refreshToken")

  if (approvedAdmins.length === 0) {
    throw new ApiError(404, "approved admins are missing")
  }

  return res
  .status(200)
  .json(new ApiResponse(201, approvedAdmins, "approved admin fetched successfully"))
})

const getDashboardStats = asyncHandler(async (req, res) => {
  const approvedVehicleOwners = await VehicleOwner.countDocuments({ status: "approved" });
  const pendingVehicleOwners = await VehicleOwner.countDocuments({ status: "pending" });
  const pendingAdmins = await Admin.countDocuments({ status: "pending" });
  const approvedAminds = await Admin.countDocuments({status: "approved"})

  return res
    .status(200)
    .json(new ApiResponse(200, {approvedVehicleOwners, pendingVehicleOwners, pendingAdmins, approvedAminds}, "Dashboard stats fetched successfully"))
})


export {
    registerAdmin,
    getPendingAdmins,
    getApprovedAdmins,
    loginAdmin,
    logoutAdmin,
    getCurrentAdmin,
    refreshAccessToken,
    changeCurrentPassword,
    approveAdmin,
    rejectAdmin,
    getDashboardStats
}