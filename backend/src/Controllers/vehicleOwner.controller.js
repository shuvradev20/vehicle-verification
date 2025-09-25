import {asyncHandler} from '../Utils/asyncHandler.js'
import {ApiError} from '../Utils/ApiError.js'
import { VehicleOwner } from '../Models/VehicleOwner.model.js'
import { uploadOnCloudinary } from '../Utils/cloudinary.js'
import {ApiResponse } from '../Utils/ApiResponse.js'
import QRCode from 'qrcode'
import { sendMail } from "../Utils/mail.js";


const registerVehicleOwner = asyncHandler(async (req, res) => {
  const {
    fullName,
    email,
    phoneNumber,
    nid,
    address,
    vehiclePlateNumber,
    chassisNumber,
    vehicleType,
  } = req.body;

  if ([fullName, email, phoneNumber, address, nid, vehicleType].some(field => !field || field.trim() === "")) {
    throw new ApiError(400, "Required fields are missing");
  }

  if (!(vehiclePlateNumber?.trim()) && !(chassisNumber?.trim())) {
    throw new ApiError(400, "Either vehicle plate number or chassis number is required");
  }

  const imageLocalPath = req.files?.image?.[0]?.path;
  const documentImageLocalPath = req.files?.documentImage?.[0]?.path;
  const licenseImageLocalPath = req.files?.licenseImage?.[0]?.path;

  if (!imageLocalPath || !documentImageLocalPath || !licenseImageLocalPath) {
    throw new ApiError(400, "Profile image, license image and document image are required");
  }

  const image = await uploadOnCloudinary(imageLocalPath);
  const documentImage = await uploadOnCloudinary(documentImageLocalPath);
  const licenseImage = await uploadOnCloudinary(licenseImageLocalPath);

  if (!image || !documentImage || !licenseImage) {
    throw new ApiError(400, "Failed to upload required images. Try again");
  }

  const VehicleOwnerData = {
    fullName,
    email,
    phoneNumber,
    nid,
    address,
    image: image.url,
    licenseImage: licenseImage.url,
    documentImage: documentImage.url,
    vehicleType,
  };

  if (vehiclePlateNumber?.trim()) {
    VehicleOwnerData.vehiclePlateNumber = vehiclePlateNumber.trim();
  }

  if (chassisNumber?.trim()) {
    VehicleOwnerData.chassisNumber = chassisNumber.trim();
  }

 try {
  const vehicleOwner = await VehicleOwner.create(VehicleOwnerData);
  return res.status(200).json(
    new ApiResponse(200, vehicleOwner, "Registration successful!")
  );
} catch (error) {
  console.error(error); 
  if (error.code === 11000) {
    const duplicateField = Object.keys(error.keyValue)[0];
    throw new ApiError(409, `${duplicateField} is already registered`);
  }
  throw new ApiError(500, "Something went wrong while registering vehicle owner");
}

});

const getPendingVehicleOwners = asyncHandler(async (req, res) => {
    const page = parseInt(req.query.page) || 1
    const limit = parseInt(req.query.limit) || 10
    const skip = (page - 1) * limit

    const total = await VehicleOwner.countDocuments({ status: "pending" })

    const pendingVehicleOwners = await VehicleOwner.find({ status: "pending" })
        .skip(skip)
        .limit(limit)

    const pagination = {
        totalPendingVehicleOwners: total,
        totalPages: Math.ceil(total / limit),
        currentPage: page,
    }

    return res
        .status(200)
        .json(new ApiResponse(200, { pendingVehicleOwners, pagination }, "Pending vehicle owners fetched successfully"))
})

const approveVehicleOwner = asyncHandler(async (req, res) => {
  const { vehicleOwnerId } = req.params;

  if (!vehicleOwnerId) {
    throw new ApiError(404, "vehicleOwnerId id not found");
  }

  const vehicleOwner = await VehicleOwner.findById(vehicleOwnerId);

  if (!vehicleOwner) {
    throw new ApiError(404, "vehicleOwner not found");
  }

  if (vehicleOwner.status === "approved") {
    throw new ApiError(400, "vehicleOwner is already approved");
  }

  vehicleOwner.status = "approved";

  const uniqueId = vehicleOwner.vehiclePlateNumber || vehicleOwner.chassisNumber;

  const qrData = {
    uniqueId: uniqueId,        
  };

  const qrString = JSON.stringify(qrData);
  const qrImageUrl = await QRCode.toDataURL(qrString, {
  color: {
    dark: "#000000",
    light: "#f6f6f6"    
  }
  })

  vehicleOwner.qrImageUrl = qrImageUrl;
  await vehicleOwner.save();

  const vehicleId = vehicleOwner.customId

  await sendMail({
    to: vehicleOwner.email,
    subject: "Vehicle Registration Approved",
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 8px;">
        <div style="text-align: center; margin-bottom: 20px;">
          <h2 style="color: #326083;">BikeVerify</h2>
        </div>
        <p>Hi <strong>${vehicleOwner.fullName}</strong>,</p>
        <p>Your vehicle registration has been <strong>approved</strong>. Please collect your QR code sticker from the office.</p>
        <p style="font-size: 12px; font-weight: bold; color: #000000; margin: 20px 0">Vehicle ID: <strong>${vehicleId}</strong></p>
        <hr style="margin: 20px 0; border: none; border-top: 1px solid #e0e0e0;" />
        <p style="font-size: 12px; color: #adb5bd; text-align: center;">
          This message was sent from BikeVerify.
        </p>
      </div>
    `
  });

  return res
    .status(200)
    .json(new ApiResponse(200, vehicleOwner, "Vehicle Registration is approved & QR code generated"));
})

const rejectVehicleOwner = asyncHandler(async(req, res) => {
    const { vehicleOwnerId } = req.params

    if (!vehicleOwnerId) {
        throw new ApiError(400, "vehicleOwner Id is required")
    }

    const vehicleOwner = await VehicleOwner.findById(vehicleOwnerId)

    if (!vehicleOwner) {
        throw new ApiError(404, "vehicleOwner not found")
    }

    const deleted = await VehicleOwner.findByIdAndDelete(vehicleOwnerId)

    if (!deleted) {
        throw new ApiError(500, "Failed to delete vehicle owner")
    }

    return res
     .status(200)
     .json(new ApiResponse(200, null, "vehicleOwner rejected successfully"))
})

const getApprovedVehicleOwners = asyncHandler(async(req, res) => {
    const page = parseInt(req.query.page) || 1
    const limit = parseInt(req.query.limit) || 10

    const skip = (page - 1) * limit

    const total = await VehicleOwner.countDocuments({status: "approved"})

    const approvedVehicleOwners = await VehicleOwner.find({status: "approved"})
    .sort({ updatedAt: -1 })
    .skip(skip)
    .limit(limit)

    if (approvedVehicleOwners.length === 0) {
      throw new ApiError(404, "No approved vehicle owners found")
    }
                            
    const pagination = {
        totalApprovedVehicleOwners: total,
        totalPages: Math.ceil(total / limit),
        currentPage: page,
    }
    
    return res
     .status(200)
     .json(new ApiResponse(200, {approvedVehicleOwners, pagination}, "approved vehicleOwners fetched successfully"))
})

const verifyScannedVehicleOwner = asyncHandler(async (req, res) => {
  const { uniqueId } = req.body;

  if (!uniqueId) {
    throw new ApiError(400, "uniqueId is required");
  }

  const vehicleOwner = await VehicleOwner.findOne({
    $or: [
      { vehiclePlateNumber: uniqueId },
      { chassisNumber: uniqueId }
    ]
  });

  if (!vehicleOwner) {
    throw new ApiError(404, "Vehicle owner not found");
  }

  return res
    .status(200)
    .json(new ApiResponse(200, vehicleOwner, "Vehicle owner verified successfully"));
});

const getApprovedVehicleOwner = asyncHandler(async (req, res) => {
  const { vehicleOwnerId } = req.params;

  const vehicleOwner = await VehicleOwner.findOne({ _id: vehicleOwnerId, status: "approved" });

  if (!vehicleOwner) {
    throw new ApiError(404, "vehicleOwner not found or not approved");
  }

  return res
    .status(200)
    .json(new ApiResponse(200, vehicleOwner, "Approved vehicleOwner fetched successfully"));
});


export {
    registerVehicleOwner,
    getPendingVehicleOwners,
    approveVehicleOwner,
    rejectVehicleOwner,
    getApprovedVehicleOwners,
    verifyScannedVehicleOwner,
    getApprovedVehicleOwner
}