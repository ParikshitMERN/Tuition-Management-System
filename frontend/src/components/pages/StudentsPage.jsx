import { useState } from "react";
import useStudents from "../hooks/useStudents";
import StudentTable from "../students/StudentTable";
import StudentForm from "../students/StudentForm";
import Modal from "../shared/Modal";
import Loader from "../shared/Loader";

const StudentsPage = () => {
  const { students, loading, createStudent, updateStudent, deleteStudent } =
    useStudents();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [billingStudent, setBillingStudent] = useState(null);

  // Filter students
  const filtered = students.filter((s) => {
    const matchSearch =
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.phone?.includes(search) ||
      s.enrolledCourse?.name?.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "all" || s.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const handleOpenAdd = () => {
    setEditingStudent(null);
    setIsModalOpen(true);
  };

  const handleEdit = (student) => {
    setEditingStudent({
      ...student,
      enrolledCourse: student.enrolledCourse?._id || student.enrolledCourse,
      dateOfBirth: student.dateOfBirth
        ? new Date(student.dateOfBirth).toISOString().split("T")[0]
        : "",
    });
    setIsModalOpen(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this student?"))
      return;
    try {
      await deleteStudent(id);
    } catch (err) {
      alert(err.response?.data?.message || "Failed to delete student");
    }
  };

  const handleSubmit = async (data) => {
    setIsSubmitting(true);
    try {
      if (editingStudent) {
        await updateStudent(editingStudent._id, data);
      } else {
        await createStudent(data);
      }
      setIsModalOpen(false);
      setEditingStudent(null);
    } catch (err) {
      alert(err.response?.data?.message || "Failed to save student");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Stats
  const activeCount = students.filter((s) => s.status === "active").length;
  const inactiveCount = students.filter((s) => s.status === "inactive").length;
  const completedCount = students.filter(
    (s) => s.status === "completed",
  ).length;

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-start justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Students</h1>
          <p className="text-slate-500 text-sm mt-1">
            Manage all enrolled students and their details
          </p>
        </div>
        <button
          onClick={handleOpenAdd}
          className="btn-primary flex items-center gap-2"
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
              d="M12 4v16m8-8H4"
            />
          </svg>
          Add Student
        </button>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
        {[
          {
            label: "Total",
            value: students.length,
            color: "bg-slate-100 text-slate-700",
          },
          {
            label: "Active",
            value: activeCount,
            color: "bg-green-100 text-green-700",
          },
          {
            label: "Inactive",
            value: inactiveCount,
            color: "bg-slate-100 text-slate-600",
          },
          {
            label: "Completed",
            value: completedCount,
            color: "bg-indigo-100 text-indigo-700",
          },
        ].map((stat) => (
          <div key={stat.label} className="card p-4">
            <p className="text-slate-500 text-xs font-medium">{stat.label}</p>
            <p className="text-2xl font-bold text-slate-900 mt-1">
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="card p-4 mb-5 flex flex-col sm:flex-row gap-3">
        {/* Search */}
        <div className="relative flex-1">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, phone or course..."
            className="input-field pl-9"
          />
        </div>

        {/* Status filter */}
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="input-field sm:w-40"
        >
          <option value="all">All Status</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
          <option value="completed">Completed</option>
        </select>
      </div>

      {/* Table */}
      <div className="card">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <p className="text-sm font-medium text-slate-700">
            {filtered.length} student{filtered.length !== 1 ? "s" : ""} found
          </p>
          {search || statusFilter !== "all" ? (
            <button
              onClick={() => {
                setSearch("");
                setStatusFilter("all");
              }}
              className="text-xs text-indigo-600 hover:underline"
            >
              Clear filters
            </button>
          ) : null}
        </div>

        {loading ? (
          <Loader text="Loading students..." />
        ) : (
          <StudentTable
            students={filtered}
            onEdit={handleEdit}
            onDelete={handleDelete}
            onViewBilling={(s) => setBillingStudent(s)}
          />
        )}
      </div>

      {/* Add / Edit Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingStudent(null);
        }}
        title={editingStudent ? "Edit Student" : "Add New Student"}
      >
        <StudentForm
          onSubmit={handleSubmit}
          defaultValues={editingStudent || {}}
          isLoading={isSubmitting}
        />
      </Modal>

      {/* Billing Modal */}
      <Modal
        isOpen={!!billingStudent}
        onClose={() => setBillingStudent(null)}
        title="Student Billing Info"
      >
        {billingStudent && (
          <div className="space-y-4">
            <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
              <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 text-lg font-bold">
                {billingStudent.name.charAt(0).toUpperCase()}
              </div>
              <div>
                <p className="font-semibold text-slate-900">
                  {billingStudent.name}
                </p>
                <p className="text-sm text-slate-500">
                  {billingStudent.enrolledCourse?.name || "No course"}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {[
                { label: "Phone", value: billingStudent.phone || "—" },
                { label: "Email", value: billingStudent.email || "—" },
                { label: "Address", value: billingStudent.address || "—" },
                {
                  label: "Guardian",
                  value: billingStudent.guardianName || "—",
                },
                {
                  label: "Guardian Phone",
                  value: billingStudent.guardianPhone || "—",
                },
                { label: "Status", value: billingStudent.status },
                {
                  label: "Monthly Fee",
                  value: billingStudent.enrolledCourse
                    ? `Rs. ${billingStudent.enrolledCourse.feeAmount}`
                    : "—",
                },
                {
                  label: "Enrolled",
                  value: billingStudent.enrollmentDate
                    ? new Date(
                        billingStudent.enrollmentDate,
                      ).toLocaleDateString()
                    : "—",
                },
              ].map((item) => (
                <div key={item.label} className="bg-slate-50 rounded-xl p-3">
                  <p className="text-xs text-slate-400 font-medium">
                    {item.label}
                  </p>
                  <p className="text-sm text-slate-900 font-medium mt-0.5 capitalize">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default StudentsPage;
