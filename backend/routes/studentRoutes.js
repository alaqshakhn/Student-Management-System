const express = require("express");
const router = express.Router();

const {
  addStudent,
  getStudents,
  updateStudent,
  deleteStudent,
} = require("../controllers/studentController");

const {
  protect,
  authorizeRoles,
} = require("../middleware/authMiddleware");


router.post("/", protect, authorizeRoles("admin"), addStudent);
router.get("/", protect, authorizeRoles("admin"), getStudents);
router.put("/:id", protect, authorizeRoles("admin"), updateStudent);
router.delete("/:id", protect, authorizeRoles("admin"), deleteStudent);

module.exports = router;