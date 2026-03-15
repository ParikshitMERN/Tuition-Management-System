import { useEffect } from "react";
import { useForm } from "react-hook-form";
import useCourses from "../hooks/useCourses";

const StudentForm = ({ onSubmit, defaultValues = {}, isLoading }) => {
  const { courses } = useCourses({ isActive: true });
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
      {/* Name + Phone */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-slate-700 text-sm font-medium mb-1.5">
            Full Name <span className="text-red-500">*</span>
          </label>
          <input
            {...register("name", { required: "Name is required" })}
            placeholder="e.g. Ram Sharma"
            className="input-field"
          />
          {errors.name && (
            <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>
          )}
        </div>
        <div>
          <label className="block text-slate-700 text-sm font-medium mb-1.5">
            Phone
          </label>
          <input
            {...register("phone")}
            placeholder="98XXXXXXXX"
            className="input-field"
          />
        </div>
      </div>

      {/* Email */}
      <div>
        <label className="block text-slate-700 text-sm font-medium mb-1.5">
          Email
        </label>
        <input
          {...register("email")}
          type="email"
          placeholder="student@email.com"
          className="input-field"
        />
      </div>

      {/* DOB + Course */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-slate-700 text-sm font-medium mb-1.5">
            Date of Birth
          </label>
          <input
            {...register("dateOfBirth")}
            type="date"
            className="input-field"
          />
        </div>
        <div>
          <label className="block text-slate-700 text-sm font-medium mb-1.5">
            Enrolled Course <span className="text-red-500">*</span>
          </label>
          <select
            {...register("enrolledCourse", { required: "Course is required" })}
            className="input-field"
          >
            <option value="">Select a course</option>
            {courses.map((c) => (
              <option key={c._id} value={c._id}>
                {c.name}
              </option>
            ))}
          </select>
          {errors.enrolledCourse && (
            <p className="text-red-500 text-xs mt-1">
              {errors.enrolledCourse.message}
            </p>
          )}
        </div>
      </div>

      {/* Address */}
      <div>
        <label className="block text-slate-700 text-sm font-medium mb-1.5">
          Address
        </label>
        <input
          {...register("address")}
          placeholder="City, District"
          className="input-field"
        />
      </div>

      {/* Guardian Name + Phone */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-slate-700 text-sm font-medium mb-1.5">
            Guardian Name
          </label>
          <input
            {...register("guardianName")}
            placeholder="Parent / Guardian"
            className="input-field"
          />
        </div>
        <div>
          <label className="block text-slate-700 text-sm font-medium mb-1.5">
            Guardian Phone
          </label>
          <input
            {...register("guardianPhone")}
            placeholder="98XXXXXXXX"
            className="input-field"
          />
        </div>
      </div>

      {/* Status */}
      <div>
        <label className="block text-slate-700 text-sm font-medium mb-1.5">
          Status
        </label>
        <select {...register("status")} className="input-field">
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
          <option value="completed">Completed</option>
        </select>
      </div>

      {/* Submit */}
      <div className="flex justify-end gap-2 pt-2">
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
            "Save Student"
          )}
        </button>
      </div>
    </form>
  );
};

export default StudentForm;
