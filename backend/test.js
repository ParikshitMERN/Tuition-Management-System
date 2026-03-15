require("dotenv").config();
const mongoose = require("mongoose");

mongoose
  .connect(process.env.MONGO_URI)
  .then(async () => {
    console.log("DB connected");

    const bcrypt = require("bcryptjs");
    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash("test123", salt);
    console.log("bcrypt works:", hash);

    const User = require("./models/User");
    try {
      const u = await User.create({
        name: "Test",
        email: "debugtest@test.com",
        password: "test123",
        role: "admin",
      });
      console.log("SUCCESS - User created:", u.name);
    } catch (e) {
      console.log("FAILED - User.create error:", e.message);
    }
    process.exit();
  })
  .catch((e) => {
    console.log("DB connection error:", e.message);
    process.exit();
  });
