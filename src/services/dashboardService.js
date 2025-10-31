// src/services/dashboardService.js
import api from './api';

const dashboardService = {
  // Get complete dashboard data
  getDashboardData: async () => {
    try {
      const response = await api.get('/dashboard');
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Get quick stats
  getQuickStats: async () => {
    try {
      const response = await api.get('/dashboard/quick-stats');
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Get department analytics
  getDepartmentAnalytics: async () => {
    try {
      const response = await api.get('/dashboard/analytics/departments');
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Get payroll analytics
  getPayrollAnalytics: async () => {
    try {
      const response = await api.get('/dashboard/analytics/payroll');
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Generate dashboard stats
  generateDashboardStats: async () => {
    try {
      const response = await api.post('/dashboard/generate-stats');
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Get historical stats
  getHistoricalStats: async (days = 30) => {
    try {
      const response = await api.get(`/dashboard/historical-stats?days=${days}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Get latest stats
  getLatestStats: async () => {
    try {
      const response = await api.get('/dashboard/latest-stats');
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },
};

export default dashboardService;
