const statusBadge = (status) => {
  const map = {
    active: "badge-active",
    inactive: "badge-inactive",
    completed: "badge-paid",
  };
  return <span className={map[status] || "badge-inactive"}>{status}</span>;
};

const StudentTable = ({ students, onEdit, onDelete, onViewBilling }) => {
  if (!students.length) {
    return (
      <div className="text-center py-16">
        <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-8 h-8 text-slate-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
            />
          </svg>
        </div>
        <p className="text-slate-500 font-medium">No students found</p>
        <p className="text-slate-400 text-sm mt-1">
          Add your first student to get started
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-slate-200">
            {[
              "Student",
              "Phone",
              "Course",
              "Enrolled On",
              "Status",
              "Actions",
            ].map((h) => (
              <th
                key={h}
                className="text-left py-3 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {students.map((s) => (
            <tr key={s._id} className="hover:bg-slate-50 transition-colors">
              {/* Student name + email */}
              <td className="py-3.5 px-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 text-sm font-bold shrink-0">
                    {s.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p className="font-medium text-slate-900">{s.name}</p>
                    {s.email && (
                      <p className="text-xs text-slate-400">{s.email}</p>
                    )}
                  </div>
                </div>
              </td>

              {/* Phone */}
              <td className="py-3.5 px-4 text-slate-600">{s.phone || "—"}</td>

              {/* Course */}
              <td className="py-3.5 px-4">
                {s.enrolledCourse ? (
                  <div>
                    <p className="text-slate-800 font-medium">
                      {s.enrolledCourse.name}
                    </p>
                    <p className="text-xs text-slate-400">
                      Rs. {s.enrolledCourse.feeAmount}/
                      {s.enrolledCourse.feeType === "monthly"
                        ? "mo"
                        : "one-time"}
                    </p>
                  </div>
                ) : (
                  <span className="text-slate-400">—</span>
                )}
              </td>

              {/* Enrollment date */}
              <td className="py-3.5 px-4 text-slate-600">
                {s.enrollmentDate
                  ? new Date(s.enrollmentDate).toLocaleDateString("en-NP", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })
                  : "—"}
              </td>

              {/* Status */}
              <td className="py-3.5 px-4">{statusBadge(s.status)}</td>

              {/* Actions */}
              <td className="py-3.5 px-4">
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => onViewBilling(s)}
                    title="View Billing"
                    className="p-1.5 rounded-lg text-indigo-600 hover:bg-indigo-50 transition-colors"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-4 h-4"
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
                  </button>
                  <button
                    onClick={() => onEdit(s)}
                    title="Edit"
                    className="p-1.5 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-4 h-4"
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
                  </button>
                  <button
                    onClick={() => onDelete(s._id)}
                    title="Delete"
                    className="p-1.5 rounded-lg text-red-500 hover:bg-red-50 transition-colors"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-4 h-4"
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
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default StudentTable;
