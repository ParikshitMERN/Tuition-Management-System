const mongoose = require("mongoose");

const courseSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Course name is required"],
      trim: true,
      unique: true,
    },
    description: {
      type: String,
      trim: true,
    },
    subject: {
      type: String,
      required: [true, "Subject is required"],
      trim: true,
    },
    duration: {
      type: Number,
      required: [true, "Duration is required"],
      min: 1,
    },
    feeType: {
      type: String,
      enum: ["monthly", "one-time"],
      required: [true, "Fee type is required"],
    },
    feeAmount: {
      type: Number,
      required: [true, "Fee amount is required"],
      min: 0,
    },
    schedule: {
      type: String,
      trim: true,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Course", courseSchema);
