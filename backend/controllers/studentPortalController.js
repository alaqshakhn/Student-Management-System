const Student = require("../models/Student");
const Attendance = require("../models/Attendance");


const getMyProfile = async (req, res) => {
  try {
    const student = await Student.findById(req.user.student);

    if (!student) {
      return res.status(404).json({
        message: "Student profile not found",
      });
    }

    res.json(student);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


const getMyAttendance = async (req, res) => {
  try {
    const attendance = await Attendance.find({
      student: req.user.student,
    }).sort({ date: -1 });

    res.json(attendance);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getMyProfile, getMyAttendance };