import { Router } from "express";
import {
  registerVehicleOwner,
  getPendingVehicleOwners,
  approveVehicleOwner,
  rejectVehicleOwner,
  getApprovedVehicleOwners,
  verifyScannedVehicleOwner,
  getApprovedVehicleOwner,
} from "../Controllers/vehicleOwner.controller.js";

import { upload } from "../Middlewares/multer.middleware.js";

const router = Router();

router
  .route("/")
  .post(
    upload.fields([
      { name: "image", maxCount: 1 },
      { name: "licenseImage", maxCount: 1 },
      { name: "documentImage", maxCount: 1 },
    ]),
    registerVehicleOwner
  );

router.route("/pending").get(getPendingVehicleOwners);
router.route("/:vehicleOwnerId/approve").patch(approveVehicleOwner);
router.route("/:vehicleOwnerId/reject").patch(rejectVehicleOwner);
router.route("/verify").post(verifyScannedVehicleOwner);
router.route("/approved").get(getApprovedVehicleOwners);
router.route("/:vehicleOwnerId").get(getApprovedVehicleOwner);

export default router;
