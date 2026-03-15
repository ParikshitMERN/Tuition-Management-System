const mongoose = require("mongoose");

const paymentSchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Student",
      required: [true, "Student is required"],
    },
    course: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Course",
      required: [true, "Course is required"],
    },
    amountDue: {
      type: Number,
      required: [true, "Amount due is required"],
      min: 0,
    },
    amountPaid: {
      type: Number,
      default: 0,
      min: 0,
    },
    dueDate: {
      type: Date,
      required: [true, "Due date is required"],
    },
    paidDate: {
      type: Date,
    },
    paymentMethod: {
      type: String,
      enum: ["cash", "bank_transfer", "online", "cheque"],
      default: "cash",
    },
    status: {
      type: String,
      enum: ["pending", "paid", "overdue", "partial"],
      default: "pending",
    },
    month: {
      type: String, // e.g. "2025-04"
    },
    notes: {
      type: String,
      trim: true,
    },
  },
  { timestamps: true },
);

// ─── Auto set status before saving ────────────────────────────
paymentSchema.pre("save", async function () {
  if (this.amountPaid >= this.amountDue) {
    this.status = "paid";
    if (!this.paidDate) this.paidDate = new Date();
  } else if (this.amountPaid > 0 && this.amountPaid < this.amountDue) {
    this.status = "partial";
  } else if (new Date() > this.dueDate && this.amountPaid === 0) {
    this.status = "overdue";
  }
});

module.exports = mongoose.model("Payment", paymentSchema);
