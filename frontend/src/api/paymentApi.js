import axiosInstance from "./axiosInstance";

export const getPaymentsApi = (params) =>
  axiosInstance.get("/payments", { params });
export const getPaymentByIdApi = (id) => axiosInstance.get(`/payments/${id}`);
export const createPaymentApi = (data) => axiosInstance.post("/payments", data);
export const updatePaymentApi = (id, data) =>
  axiosInstance.put(`/payments/${id}`, data);
export const deletePaymentApi = (id) => axiosInstance.delete(`/payments/${id}`);
export const getStudentBillingSummary = (studentId) =>
  axiosInstance.get(`/payments/summary/${studentId}`);
