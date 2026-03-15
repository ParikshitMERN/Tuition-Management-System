const express = require("express");
const router = express.Router();
const {
  getPayments,
  getPaymentById,
  createPayment,
  updatePayment,
  deletePayment,
  getStudentBillingSummary,
} = require("../controllers/paymentController");
const { protect } = require("../middleware/authMiddleware");

// ⚠️ summary route MUST be before /:id
// otherwise Express reads "summary" as an id
router.get("/summary/:studentId", protect, getStudentBillingSummary);

router.route("/").get(protect, getPayments).post(protect, createPayment);

router
  .route("/:id")
  .get(protect, getPaymentById)
  .put(protect, updatePayment)
  .delete(protect, deletePayment);

module.exports = router;
