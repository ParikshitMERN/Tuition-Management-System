import { useState, useEffect, useCallback } from "react";
import {
  getStudentsApi,
  createStudentApi,
  updateStudentApi,
  deleteStudentApi,
} from "../../api/studentApi";

const useStudents = (filters = {}) => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchStudents = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await getStudentsApi(filters);
      setStudents(data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to fetch students");
    } finally {
      setLoading(false);
    }
  }, [JSON.stringify(filters)]);

  useEffect(() => {
    fetchStudents();
  }, [fetchStudents]);

  const createStudent = async (studentData) => {
    const { data } = await createStudentApi(studentData);
    setStudents((prev) => [data, ...prev]);
    return data;
  };

  const updateStudent = async (id, studentData) => {
    const { data } = await updateStudentApi(id, studentData);
    setStudents((prev) => prev.map((s) => (s._id === id ? data : s)));
    return data;
  };

  const deleteStudent = async (id) => {
    await deleteStudentApi(id);
    setStudents((prev) => prev.filter((s) => s._id !== id));
  };

  return {
    students,
    loading,
    error,
    refetch: fetchStudents,
    createStudent,
    updateStudent,
    deleteStudent,
  };
};

export default useStudents;
