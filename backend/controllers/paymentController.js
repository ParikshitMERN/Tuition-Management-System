const Payment = require("../models/Payment");
const Student = require("../models/Student");

// @desc    Get all payments
// @route   GET /api/payments
// @access  Private
const getPayments = async (req, res) => {
  try {
    const { studentId, status, month } = req.query;
    const filter = {};

    if (studentId) filter.student = studentId;
    if (status) filter.status = status;
    if (month) filter.month = month;

    const payments = await Payment.find(filter)
      .populate("student", "name phone")
      .populate("course", "name feeAmount feeType")
      .sort({ dueDate: -1 });

    res.json(payments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single payment by ID
// @route   GET /api/payments/:id
// @access  Private
const getPaymentById = async (req, res) => {
  try {
    const payment = await Payment.findById(req.params.id)
      .populate(
        "student",
        "name phone email address guardianName guardianPhone",
      )
      .populate("course", "name feeAmount feeType subject");

    if (!payment) {
      return res.status(404).json({ message: "Payment not found" });
    }

    res.json(payment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create payment record
// @route   POST /api/payments
// @access  Private
const createPayment = async (req, res) => {
  try {
    const payment = await Payment.create(req.body);

    const populated = await payment.populate([
      { path: "student", select: "name phone" },
      { path: "course", select: "name feeAmount feeType" },
    ]);

    res.status(201).json(populated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update payment
// @route   PUT /api/payments/:id
// @access  Private
const updatePayment = async (req, res) => {
  try {
    const payment = await Payment.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    })
      .populate("student", "name phone")
      .populate("course", "name feeAmount feeType");

    if (!payment) {
      return res.status(404).json({ message: "Payment not found" });
    }

    res.json(payment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete payment
// @route   DELETE /api/payments/:id
// @access  Private
const deletePayment = async (req, res) => {
  try {
    const payment = await Payment.findByIdAndDelete(req.params.id);

    if (!payment) {
      return res.status(404).json({ message: "Payment not found" });
    }

    res.json({ message: "Payment deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get billing summary for a student
// @route   GET /api/payments/summary/:studentId
// @access  Private
const getStudentBillingSummary = async (req, res) => {
  try {
    const { studentId } = req.params;

    // check student exists
    const student =
      await Student.findById(studentId).populate("enrolledCourse");

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    const payments = await Payment.find({ student: studentId }).sort({
      dueDate: -1,
    });

    // calculate totals
    const totalDue = payments.reduce((sum, p) => sum + p.amountDue, 0);
    const totalPaid = payments.reduce((sum, p) => sum + p.amountPaid, 0);
    const totalPending = totalDue - totalPaid;
    const overdueCount = payments.filter((p) => p.status === "overdue").length;
    const paidCount = payments.filter((p) => p.status === "paid").length;

    res.json({
      student,
      summary: {
        totalDue,
        totalPaid,
        totalPending,
        overdueCount,
        paidCount,
        totalRecords: payments.length,
      },
      payments,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getPayments,
  getPaymentById,
  createPayment,
  updatePayment,
  deletePayment,
  getStudentBillingSummary,
};
