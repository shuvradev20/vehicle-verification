import { Router } from "express";
import {
  approveAdmin,
  changeCurrentPassword,
  getApprovedAdmins,
  getCurrentAdmin,
  getDashboardStats,
  getPendingAdmins,
  loginAdmin,
  logoutAdmin,
  refreshAccessToken,
  registerAdmin,
  rejectAdmin,
} from "../Controllers/admin.controller.js";

import { upload } from "../Middlewares/multer.middleware.js";
import { verifyJwt } from "../Middlewares/auth.middleware.js";

const router = Router();

router
  .route("/")
  .post(
    upload.fields([
      { name: "image", maxCount: 1 },
      { name: "documentImage", maxCount: 1 },
    ]),
    registerAdmin
  );

router.route("/login").post(loginAdmin);
router.route("/logout").post(verifyJwt, logoutAdmin);
router.route("/refresh").post(refreshAccessToken);
router.route("/current").get(verifyJwt, getCurrentAdmin);
router.route("/change-password").patch(verifyJwt, changeCurrentPassword);
router.route("/pending").get(verifyJwt, getPendingAdmins);
router.route("/approved").get(verifyJwt, getApprovedAdmins);
router.route("/:adminId/approve").patch(verifyJwt, approveAdmin);
router.route("/:adminId/reject").patch(verifyJwt, rejectAdmin);
router.route("/dashboard-stats").get(verifyJwt, getDashboardStats);

export default router;
