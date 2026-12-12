const express = require("express");
const router = express.Router();

const { getMyProfile, getMyAttendance, } = require("../controllers/studentPortalController");

const { protect, authorizeRoles } = require("../middleware/authMiddleware");

router.get("/me", protect, authorizeRoles("student"), getMyProfile);

router.get(
  "/my-attendance",
  protect,
  authorizeRoles("student"),
  getMyAttendance
);

module.exports = router;