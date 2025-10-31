// src/services/payrollService.js - UPDATED
import api from './api';

const payrollService = {
  // Get all payrolls with proper employee data
  getAllPayrolls: async () => {
    try {
      const response = await api.get('/payroll');
      console.log('Payroll API Response:', response.data); // Debug log
      return response.data;
    } catch (error) {
      console.error('Error fetching payrolls:', error);
      throw error.response?.data || error.message;
    }
  },

  // Generate payroll for employee
  generatePayroll: async (employeeId, payPeriod) => {
    try {
      const response = await api.post(`/payroll/generate/${employeeId}?payPeriod=${payPeriod}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Get payroll history for employee
  getEmployeePayrollHistory: async (employeeId) => {
    try {
      const response = await api.get(`/payroll/employee/${employeeId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Get payroll by period
  getPayrollByPeriod: async (payPeriod) => {
    try {
      const response = await api.get(`/payroll/period/${payPeriod}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Update payroll status
  updatePayrollStatus: async (payrollId, status) => {
    try {
      const response = await api.put(`/payroll/${payrollId}/status?status=${status}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Get payroll summary for period
  getPayrollSummary: async (payPeriod) => {
    try {
      const response = await api.get(`/payroll/report/summary?payPeriod=${payPeriod}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Get total payroll cost for period
  getTotalPayrollCost: async (payPeriod) => {
    try {
      const response = await api.get(`/payroll/cost/${payPeriod}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Get payroll by status
  getPayrollByStatus: async (status) => {
    try {
      const response = await api.get(`/payroll/status/${status}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },
};

export default payrollService;
