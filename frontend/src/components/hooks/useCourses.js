import { useState, useEffect, useCallback } from "react";
import {
  getCoursesApi,
  createCourseApi,
  updateCourseApi,
  deleteCourseApi,
} from "../../api/courseApi";

const useCourses = (filters = {}) => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchCourses = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await getCoursesApi(filters);
      setCourses(data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to fetch courses");
    } finally {
      setLoading(false);
    }
  }, [JSON.stringify(filters)]);

  useEffect(() => {
    fetchCourses();
  }, [fetchCourses]);

  const createCourse = async (courseData) => {
    const { data } = await createCourseApi(courseData);
    setCourses((prev) => [data, ...prev]);
    return data;
  };

  const updateCourse = async (id, courseData) => {
    const { data } = await updateCourseApi(id, courseData);
    setCourses((prev) => prev.map((c) => (c._id === id ? data : c)));
    return data;
  };

  const deleteCourse = async (id) => {
    await deleteCourseApi(id);
    setCourses((prev) => prev.filter((c) => c._id !== id));
  };

  return {
    courses,
    loading,
    error,
    refetch: fetchCourses,
    createCourse,
    updateCourse,
    deleteCourse,
  };
};

export default useCourses;
