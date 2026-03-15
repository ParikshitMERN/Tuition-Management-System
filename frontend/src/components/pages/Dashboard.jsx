import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import useStudents from "../hooks/useStudents";
import useCourses from "../hooks/useCourses";
import usePayments from "../hooks/usePayments";
import Loader from "../shared/Loader";

const StatCard = ({ title, value, subtitle, icon, color, onClick }) => (
  <div
    onClick={onClick}
    className="card p-6 cursor-pointer hover:shadow-md transition-shadow duration-200"
  >
    <div className="flex items-start justify-between">
      <div>
        <p className="text-slate-500 text-sm font-medium">{title}</p>
        <p className="text-3xl font-bold text-slate-900 mt-1">{value}</p>
        {subtitle && <p className="text-slate-400 text-xs mt-1">{subtitle}</p>}
      </div>
      <div
        className={`w-12 h-12 rounded-2xl flex items-center justify-center ${color}`}
      >
        {icon}
      </div>
    </div>
  </div>
);

const RecentStudentRow = ({ student }) => (
  <div className="flex items-center justify-between py-3 border-b border-slate-100 last:border-0">
    <div className="flex items-center gap-3">
      <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 text-sm font-bold">
        {student.name.charAt(0).toUpperCase()}
      </div>
      <div>
        <p className="text-sm font-medium text-slate-900">{student.name}</p>
        <p className="text-xs text-slate-400">
          {student.enrolledCourse?.name || "No course"}
        </p>
      </div>
    </div>
    <span className={`badge-${student.status}`}>{student.status}</span>
  </div>
);

const RecentPaymentRow = ({ payment }) => (
  <div className="flex items-center justify-between py-3 border-b border-slate-100 last:border-0">
    <div className="flex items-center gap-3">
      <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 text-xs font-bold">
        Rs
      </div>
      <div>
        <p className="text-sm font-medium text-slate-900">
          {payment.student?.name || "Unknown"}
        </p>
        <p className="text-xs text-slate-400">
          {payment.month || new Date(payment.createdAt).toLocaleDateString()}
        </p>
      </div>
    </div>
    <div className="text-right">
      <p className="text-sm font-semibold text-slate-900">
        Rs. {payment.amountDue}
      </p>
      <span className={`badge-${payment.status}`}>{payment.status}</span>
    </div>
  </div>
);

const Dashboard = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  const { students, loading: sLoad } = useStudents();
  const { courses, loading: cLoad } = useCourses();
  const { payments, loading: pLoad } = usePayments();

  const isLoading = sLoad || cLoad || pLoad;

  const activeStudents = students.filter((s) => s.status === "active").length;
  const activeCourses = courses.filter((c) => c.isActive).length;
  const totalCollected = payments
    .filter((p) => p.status === "paid")
    .reduce((sum, p) => sum + p.amountPaid, 0);
  const pendingPayments = payments.filter(
    (p) => p.status === "pending" || p.status === "overdue",
  ).length;
  const overduePayments = payments.filter((p) => p.status === "overdue").length;

  const recentStudents = [...students].slice(0, 5);
  const recentPayments = [...payments].slice(0, 5);

  if (isLoading) return <Loader text="Loading dashboard..." />;

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">
          Good morning, {user?.name?.split(" ")[0]} 👋
        </h1>
        <p className="text-slate-500 text-sm mt-1">
          Here's what's happening at your tuition centre today.
        </p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
        <StatCard
          title="Total Students"
          value={students.length}
          subtitle={`${activeStudents} active`}
          color="bg-indigo-100"
          onClick={() => navigate("/students")}
          icon={
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-6 h-6 text-indigo-600"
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
          }
        />
        <StatCard
          title="Total Courses"
          value={courses.length}
          subtitle={`${activeCourses} active`}
          color="bg-violet-100"
          onClick={() => navigate("/courses")}
          icon={
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-6 h-6 text-violet-600"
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
          }
        />
        <StatCard
          title="Total Collected"
          value={`Rs. ${totalCollected.toLocaleString()}`}
          subtitle="from paid payments"
          color="bg-emerald-100"
          onClick={() => navigate("/payments")}
          icon={
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-6 h-6 text-emerald-600"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"
              />
            </svg>
          }
        />
        <StatCard
          title="Pending Payments"
          value={pendingPayments}
          subtitle={
            overduePayments > 0 ? `${overduePayments} overdue` : "all on track"
          }
          color={overduePayments > 0 ? "bg-red-100" : "bg-amber-100"}
          onClick={() => navigate("/payments")}
          icon={
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className={`w-6 h-6 ${overduePayments > 0 ? "text-red-500" : "text-amber-500"}`}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          }
        />
      </div>

      {/* Recent sections */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-6">
        {/* Recent Students */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-bold text-slate-900">
              Recent Students
            </h2>
            <button
              onClick={() => navigate("/students")}
              className="text-indigo-600 text-sm font-medium hover:underline"
            >
              View all
            </button>
          </div>
          {recentStudents.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-slate-400 text-sm">No students yet</p>
              <button
                onClick={() => navigate("/students")}
                className="btn-primary mt-3"
              >
                Add Student
              </button>
            </div>
          ) : (
            recentStudents.map((s) => (
              <RecentStudentRow key={s._id} student={s} />
            ))
          )}
        </div>

        {/* Recent Payments */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-bold text-slate-900">
              Recent Payments
            </h2>
            <button
              onClick={() => navigate("/payments")}
              className="text-indigo-600 text-sm font-medium hover:underline"
            >
              View all
            </button>
          </div>
          {recentPayments.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-slate-400 text-sm">No payments yet</p>
              <button
                onClick={() => navigate("/payments")}
                className="btn-primary mt-3"
              >
                Add Payment
              </button>
            </div>
          ) : (
            recentPayments.map((p) => (
              <RecentPaymentRow key={p._id} payment={p} />
            ))
          )}
        </div>
      </div>

      {/* Course Overview */}
      <div className="card p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-bold text-slate-900">
            Course Overview
          </h2>
          <button
            onClick={() => navigate("/courses")}
            className="text-indigo-600 text-sm font-medium hover:underline"
          >
            View all
          </button>
        </div>
        {courses.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-slate-400 text-sm">No courses yet</p>
            <button
              onClick={() => navigate("/courses")}
              className="btn-primary mt-3"
            >
              Add Course
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
            {courses.map((course) => {
              const enrolled = students.filter(
                (s) => s.enrolledCourse?._id === course._id,
              ).length;
              return (
                <div
                  key={course._id}
                  className="bg-slate-50 rounded-xl p-4 border border-slate-100"
                >
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-sm font-semibold text-slate-900 leading-tight">
                      {course.name}
                    </h3>
                    <span
                      className={
                        course.isActive ? "badge-active" : "badge-inactive"
                      }
                    >
                      {course.isActive ? "Active" : "Inactive"}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mb-3">
                    {course.subject}
                  </p>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-500">
                      {enrolled} student{enrolled !== 1 ? "s" : ""}
                    </span>
                    <span className="font-semibold text-indigo-600">
                      Rs. {course.feeAmount}
                      <span className="text-slate-400 font-normal">
                        /{course.feeType === "monthly" ? "mo" : "one-time"}
                      </span>
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
