
const Attendance = require("../models/Attendance");


const saveAttendance = async (req, res) => {
  try {
    const { date, records } = req.body;

    if (!date || !Array.isArray(records) || records.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Date and attendance records are required",
      });
    }

    const operations = records.map((record) => ({
      updateOne: {
        filter: {
          student: record.studentId,
          date: date,
        },
        update: {
          $set: {
            status: record.status,
          },
        },
        upsert: true,
      },
    }));

    await Attendance.bulkWrite(operations);

    res.status(200).json({
      success: true,
      message: "Attendance saved successfully",
    });
  } catch (error) {
    console.error("Save Attendance Error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to save attendance",
    });
  }
};


const getAttendance = async (req, res) => {
  try {
    const { date } = req.query;

    if (!date) {
      return res.status(400).json({
        success: false,
        message: "Date is required",
      });
    }

    const records = await Attendance.find({ date })
      .populate("student", "fullName enrollmentNumber course");

    res.status(200).json({
      success: true,
      records,
    });
  } catch (error) {
    console.error("Get Attendance Error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch attendance",
    });
  }
};

module.exports = {
  saveAttendance,
  getAttendance,
};
