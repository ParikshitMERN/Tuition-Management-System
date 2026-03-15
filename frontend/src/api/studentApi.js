import axiosInstance from "./axiosInstance";

export const getStudentsApi = (params) =>
  axiosInstance.get("/students", { params });
export const getStudentByIdApi = (id) => axiosInstance.get(`/students/${id}`);
export const createStudentApi = (data) => axiosInstance.post("/students", data);
export const updateStudentApi = (id, data) =>
  axiosInstance.put(`/students/${id}`, data);
export const deleteStudentApi = (id) => axiosInstance.delete(`/students/${id}`);
