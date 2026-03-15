import { useState, useEffect, useCallback } from "react";
import {
  getPaymentsApi,
  createPaymentApi,
  updatePaymentApi,
  deletePaymentApi,
  getStudentBillingSummary,
} from "../../api/paymentApi";

const usePayments = (filters = {}) => {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchPayments = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await getPaymentsApi(filters);
      setPayments(data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to fetch payments");
    } finally {
      setLoading(false);
    }
  }, [JSON.stringify(filters)]);

  useEffect(() => {
    fetchPayments();
  }, [fetchPayments]);

  const createPayment = async (paymentData) => {
    const { data } = await createPaymentApi(paymentData);
    setPayments((prev) => [data, ...prev]);
    return data;
  };

  const updatePayment = async (id, paymentData) => {
    const { data } = await updatePaymentApi(id, paymentData);
    setPayments((prev) => prev.map((p) => (p._id === id ? data : p)));
    return data;
  };

  const deletePayment = async (id) => {
    await deletePaymentApi(id);
    setPayments((prev) => prev.filter((p) => p._id !== id));
  };

  const fetchBillingSummary = async (studentId) => {
    const { data } = await getStudentBillingSummary(studentId);
    return data;
  };

  return {
    payments,
    loading,
    error,
    refetch: fetchPayments,
    createPayment,
    updatePayment,
    deletePayment,
    fetchBillingSummary,
  };
};

export default usePayments;
