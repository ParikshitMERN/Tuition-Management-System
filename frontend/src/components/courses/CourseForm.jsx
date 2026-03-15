import { useEffect } from "react";
import { useForm } from "react-hook-form";

const CourseForm = ({ onSubmit, defaultValues = {}, isLoading }) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ defaultValues });

  useEffect(() => {
    reset(defaultValues);
  }, [JSON.stringify(defaultValues)]);

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {/* Course Name */}
      <div>
        <label className="block text-slate-700 text-sm font-medium mb-1.5">
          Course Name <span className="text-red-500">*</span>
        </label>
        <input
          {...register("name", { required: "Course name is required" })}
          placeholder="e.g. Mathematics Grade 10"
          className="input-field"
        />
        {errors.name && (
          <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>
        )}
      </div>

      {/* Subject + Duration */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-slate-700 text-sm font-medium mb-1.5">
            Subject <span className="text-red-500">*</span>
          </label>
          <input
            {...register("subject", { required: "Subject is required" })}
            placeholder="e.g. Mathematics"
            className="input-field"
          />
          {errors.subject && (
            <p className="text-red-500 text-xs mt-1">
              {errors.subject.message}
            </p>
          )}
        </div>
        <div>
          <label className="block text-slate-700 text-sm font-medium mb-1.5">
            Duration (months) <span className="text-red-500">*</span>
          </label>
          <input
            {...register("duration", {
              required: "Duration is required",
              min: { value: 1, message: "Min 1 month" },
              valueAsNumber: true,
            })}
            type="number"
            placeholder="e.g. 12"
            className="input-field"
          />
          {errors.duration && (
            <p className="text-red-500 text-xs mt-1">
              {errors.duration.message}
            </p>
          )}
        </div>
      </div>

      {/* Fee Type + Fee Amount */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-slate-700 text-sm font-medium mb-1.5">
            Fee Type <span className="text-red-500">*</span>
          </label>
          <select
            {...register("feeType", { required: "Fee type is required" })}
            className="input-field"
          >
            <option value="">Select fee type</option>
            <option value="monthly">Monthly</option>
            <option value="one-time">One-time</option>
          </select>
          {errors.feeType && (
            <p className="text-red-500 text-xs mt-1">
              {errors.feeType.message}
            </p>
          )}
        </div>
        <div>
          <label className="block text-slate-700 text-sm font-medium mb-1.5">
            Fee Amount (Rs.) <span className="text-red-500">*</span>
          </label>
          <input
            {...register("feeAmount", {
              required: "Fee amount is required",
              min: { value: 0, message: "Min 0" },
              valueAsNumber: true,
            })}
            type="number"
            placeholder="e.g. 2500"
            className="input-field"
          />
          {errors.feeAmount && (
            <p className="text-red-500 text-xs mt-1">
              {errors.feeAmount.message}
            </p>
          )}
        </div>
      </div>

      {/* Schedule */}
      <div>
        <label className="block text-slate-700 text-sm font-medium mb-1.5">
          Schedule
        </label>
        <input
          {...register("schedule")}
          placeholder="e.g. Mon/Wed/Fri 4pm–6pm"
          className="input-field"
        />
      </div>

      {/* Description */}
      <div>
        <label className="block text-slate-700 text-sm font-medium mb-1.5">
          Description
        </label>
        <textarea
          {...register("description")}
          rows={3}
          placeholder="Brief course description..."
          className="input-field resize-none"
        />
      </div>

      {/* Is Active */}
      <div className="flex items-center gap-3 bg-slate-50 rounded-xl p-3">
        <input
          {...register("isActive")}
          type="checkbox"
          id="isActive"
          defaultChecked
          className="w-4 h-4 accent-indigo-600 rounded"
        />
        <div>
          <label
            htmlFor="isActive"
            className="text-sm font-medium text-slate-700 cursor-pointer"
          >
            Active Course
          </label>
          <p className="text-xs text-slate-400">
            Active courses are visible for student enrollment
          </p>
        </div>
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
            "Save Course"
          )}
        </button>
      </div>
    </form>
  );
};

export default CourseForm;
