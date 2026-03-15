const CourseCard = ({ course, enrolledCount, onEdit, onDelete }) => (
  <div className="card p-6 flex flex-col gap-4 hover:shadow-md transition-shadow duration-200">
    {/* Header */}
    <div className="flex items-start justify-between gap-3">
      <div className="w-10 h-10 bg-indigo-100 rounded-xl flex items-center justify-center shrink-0">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-5 h-5 text-indigo-600"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
          />
        </svg>
      </div>
      <span className={course.isActive ? "badge-active" : "badge-inactive"}>
        {course.isActive ? "Active" : "Inactive"}
      </span>
    </div>

    {/* Course info */}
    <div>
      <h3 className="font-bold text-slate-900 text-base leading-tight">
        {course.name}
      </h3>
      <p className="text-indigo-600 text-xs font-medium mt-1">
        {course.subject}
      </p>
      {course.description && (
        <p className="text-slate-500 text-sm mt-2 leading-relaxed line-clamp-2">
          {course.description}
        </p>
      )}
    </div>

    {/* Stats grid */}
    <div className="grid grid-cols-3 gap-2">
      <div className="bg-slate-50 rounded-xl p-3 text-center">
        <p className="text-xs text-slate-400 font-medium">Duration</p>
        <p className="text-sm font-bold text-slate-900 mt-0.5">
          {course.duration}
          <span className="text-xs font-normal text-slate-500"> mo</span>
        </p>
      </div>
      <div className="bg-indigo-50 rounded-xl p-3 text-center">
        <p className="text-xs text-indigo-400 font-medium">Fee</p>
        <p className="text-sm font-bold text-indigo-700 mt-0.5">
          Rs.{course.feeAmount}
        </p>
      </div>
      <div className="bg-slate-50 rounded-xl p-3 text-center">
        <p className="text-xs text-slate-400 font-medium">Students</p>
        <p className="text-sm font-bold text-slate-900 mt-0.5">
          {enrolledCount}
        </p>
      </div>
    </div>

    {/* Fee type + schedule */}
    <div className="space-y-1.5">
      <div className="flex items-center gap-2 text-xs text-slate-500">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-3.5 h-3.5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"
          />
        </svg>
        <span className="capitalize">{course.feeType} fee</span>
      </div>
      {course.schedule && (
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-3.5 h-3.5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          <span>{course.schedule}</span>
        </div>
      )}
    </div>

    {/* Actions */}
    <div className="flex gap-2 pt-2 border-t border-slate-100">
      <button
        onClick={() => onEdit(course)}
        className="btn-secondary flex-1 flex items-center justify-center gap-1.5"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-3.5 h-3.5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
          />
        </svg>
        Edit
      </button>
      <button
        onClick={() => onDelete(course._id)}
        className="btn-danger flex-1 flex items-center justify-center gap-1.5"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-3.5 h-3.5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
          />
        </svg>
        Delete
      </button>
    </div>
  </div>
);

export default CourseCard;
