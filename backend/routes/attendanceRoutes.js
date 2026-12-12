const express = require("express");
const router = express.Router();

const {
  saveAttendance,
  getAttendance,
} = require("../controllers/attendanceController");

const {
  protect,
  authorizeRoles,
} = require("../middleware/authMiddleware");


router.post("/", protect, authorizeRoles("admin"), saveAttendance);
router.get("/", protect, authorizeRoles("admin"), getAttendance);

module.exports = router;