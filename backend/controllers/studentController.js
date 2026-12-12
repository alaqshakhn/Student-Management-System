

const Student = require("../models/Student");
const User = require("../models/User");
const bcrypt = require("bcryptjs");
const crypto = require("crypto");
const Attendance = require("../models/Attendance");


const addStudent = async (req, res) => {
  let student;

  try {
    const {
      fullName,
      email,
      phone,
      enrollmentNumber,
      course,
      academicYear,
    } = req.body;

   
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "An account with this email already exists",
      });
    }

   
    const temporaryPassword = crypto.randomBytes(9).toString("hex");

    
    const hashedPassword = await bcrypt.hash(temporaryPassword, 10);

    student = await Student.create({
      fullName,
      email,
      phone,
      enrollmentNumber,
      course,
      academicYear,
    });

   
    await User.create({
      fullName,
      email,
      password: hashedPassword,
      role: "student",
      student: student._id,
      mustChangePassword: true,
    });

    res.status(201).json({
      success: true,
      message: "Student and login account created successfully",
      student,
      temporaryPassword,
    });

  } catch (error) {

    
    if (student) {
      await Student.findByIdAndDelete(student._id);
    }

    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "Email or enrollment number already exists",
      });
    }

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


const getStudents = async (req, res) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: students.length,
      students,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};



const updateStudent = async (req, res) => {
  try {
    const allowedFields = [
      "fullName",
      "email",
      "phone",
      "enrollmentNumber",
      "course",
      "academicYear",
      "status",
    ];

    const updates = {};

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    });

    const student = await Student.findById(req.params.id);

    if (!student) {
      return res.status(404).json({
        success: false,
        message: "Student not found",
      });
    }

    const user = await User.findOne({ student: student._id });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "Student login account not found",
      });
    }

    if (updates.email) {
      const existingUser = await User.findOne({
        email: updates.email.toLowerCase().trim(),
        _id: { $ne: user._id },
      });

      if (existingUser) {
        return res.status(409).json({
          success: false,
          message: "Email is already used by another account",
        });
      }
    }

    Object.assign(student, updates);

    if (updates.fullName !== undefined) {
      user.fullName = updates.fullName;
    }

    if (updates.email !== undefined) {
      user.email = updates.email;
    }

    await Promise.all([
      student.validate(),
      user.validate(),
    ]);

    await student.save();
    await user.save();

    res.status(200).json({
      success: true,
      message: "Student and login account updated successfully",
      student,
    });

  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "Email or enrollment number already exists",
      });
    }

    console.error("Update Student Error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to update student",
    });
  }
};


const deleteStudent = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);

    if (!student) {
      return res.status(404).json({
        success: false,
        message: "Student not found",
      });
    }

    await Promise.all([
      User.deleteMany({ student: student._id }),
      Attendance.deleteMany({ student: student._id }),
    ]);

    await Student.findByIdAndDelete(student._id);

    res.status(200).json({
      success: true,
      message: "Student and related records deleted successfully",
    });

  } catch (error) {
    console.error("Delete Student Error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to delete student",
    });
  }
};


module.exports = { addStudent, getStudents, updateStudent, deleteStudent };
