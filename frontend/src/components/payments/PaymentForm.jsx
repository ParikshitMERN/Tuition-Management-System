import { useEffect } from "react";
import { useForm } from "react-hook-form";
import useStudents from "../hooks/useStudents";

const PaymentForm = ({ onSubmit, defaultValues = {}, isLoading }) => {
  const { students } = useStudents({ status: "active" });

  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors },
  } = useForm({ defaultValues });

  useEffect(() => {
    reset(defaultValues);
  }, [JSON.stringify(defaultValues)]);

  const selectedStudentId = watch("student");
  const selectedStudent = students.find((s) => s._id === selectedStudentId);

  // Auto fill course and amount when student is selected
  useEffect(() => {
    if (selectedStudent) {
      setValue("course", selectedStudent.enrolledCourse?._id || "");
      setValue("amountDue", selectedStudent.enrolledCourse?.feeAmount || "");
    }
  }, [selectedStudentId]);

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {/* Student */}
      <div>
        <label className="block text-slate-700 text-sm font-medium mb-1.5">
          Student <span className="text-red-500">*</span>
        </label>
        <select
          {...register("student", { required: "Student is required" })}
          className="input-field"
        >
          <option value="">Select student</option>
          {students.map((s) => (
            <option key={s._id} value={s._id}>
              {s.name} — {s.enrolledCourse?.name || "No course"}
            </option>
          ))}
        </select>
        {errors.student && (
          <p className="text-red-500 text-xs mt-1">{errors.student.message}</p>
        )}
      </div>

      {/* Auto filled course info */}
      {selectedStudent && (
        <div className="bg-indigo-50 border border-indigo-100 rounded-xl px-4 py-3 flex items-center gap-3">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-4 h-4 text-indigo-500 shrink-0"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          <p className="text-indigo-700 text-xs">
            Course:{" "}
            <span className="font-semibold">
              {selectedStudent.enrolledCourse?.name}
            </span>
            {" · "}Fee:{" "}
            <span className="font-semibold">
              Rs. {selectedStudent.enrolledCourse?.feeAmount}
            </span>
            {" · "}
            <span className="capitalize">
              {selectedStudent.enrolledCourse?.feeType}
            </span>
          </p>
        </div>
      )}

      {/* Hidden course field */}
      <input type="hidden" {...register("course")} />

      {/* Amount Due + Amount Paid */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-slate-700 text-sm font-medium mb-1.5">
            Amount Due (Rs.) <span className="text-red-500">*</span>
          </label>
          <input
            {...register("amountDue", {
              required: "Amount due is required",
              min: { value: 0, message: "Min 0" },
              valueAsNumber: true,
            })}
            type="number"
            placeholder="e.g. 2500"
            className="input-field"
          />
          {errors.amountDue && (
            <p className="text-red-500 text-xs mt-1">
              {errors.amountDue.message}
            </p>
          )}
        </div>
        <div>
          <label className="block text-slate-700 text-sm font-medium mb-1.5">
            Amount Paid (Rs.)
          </label>
          <input
            {...register("amountPaid", {
              min: { value: 0, message: "Min 0" },
              valueAsNumber: true,
            })}
            type="number"
            placeholder="e.g. 2500"
            className="input-field"
          />
        </div>
      </div>

      {/* Due Date + Month */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-slate-700 text-sm font-medium mb-1.5">
            Due Date <span className="text-red-500">*</span>
          </label>
          <input
            {...register("dueDate", { required: "Due date is required" })}
            type="date"
            className="input-field"
          />
          {errors.dueDate && (
            <p className="text-red-500 text-xs mt-1">
              {errors.dueDate.message}
            </p>
          )}
        </div>
        <div>
          <label className="block text-slate-700 text-sm font-medium mb-1.5">
            Month
          </label>
          <input {...register("month")} type="month" className="input-field" />
        </div>
      </div>

      {/* Payment Method */}
      <div>
        <label className="block text-slate-700 text-sm font-medium mb-1.5">
          Payment Method
        </label>
        <select {...register("paymentMethod")} className="input-field">
          <option value="cash">Cash</option>
          <option value="bank_transfer">Bank Transfer</option>
          <option value="online">Online</option>
          <option value="cheque">Cheque</option>
        </select>
      </div>

      {/* Notes */}
      <div>
        <label className="block text-slate-700 text-sm font-medium mb-1.5">
          Notes
        </label>
        <textarea
          {...register("notes")}
          rows={2}
          placeholder="Any notes about this payment..."
          className="input-field resize-none"
        />
      </div>

      {/* Submit */}
      <div className="flex justify-end pt-2">
        <button type="submit" disabled={isLoading} className="btn-primary">
          {isLoading ? (
            <span className="flex items-center gap-2">
              <svg
                className="animate-spin w-4 h-4"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8v8z"
                />
              </svg>
              Saving...
            </span>
          ) : (
            "Save Payment"
          )}
        </button>
      </div>
    </form>
  );
};

export default PaymentForm;
