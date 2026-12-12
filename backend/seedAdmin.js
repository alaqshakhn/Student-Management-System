require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/User");

const createAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const hashedPassword = await bcrypt.hash(
      process.env.ADMIN_PASSWORD,
      10
    );

    const existingAdmin = await User.findOne({
      role: "admin",
    });

    if (existingAdmin) {
      existingAdmin.email = process.env.ADMIN_EMAIL;
      existingAdmin.password = hashedPassword;
      existingAdmin.fullName = "Admin";
      await existingAdmin.save();

      console.log("Admin credentials updated successfully!");
    } else {
      await User.create({
        fullName: "Admin",
        email: process.env.ADMIN_EMAIL,
        password: hashedPassword,
        role: "admin",
      });

      console.log("Admin account created successfully!");
    }
  } catch (error) {
    console.log(error.message);
  } finally {
    await mongoose.disconnect();
  }
};

createAdmin();