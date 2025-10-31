// src/services/attendanceService.js - UPDATED
import api from './api';

const attendanceService = {
  // Get all attendance records
  getAllAttendances: async () => {
    try {
      const response = await api.get('/attendances');
      console.log('Attendance API Response:', response.data); // Debug log
      return response.data;
    } catch (error) {
      console.error('Error fetching attendances:', error);
      throw error.response?.data || error.message;
    }
  },

  // Get attendance by ID
  getAttendanceById: async (id) => {
    try {
      const response = await api.get(`/attendances/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Create new attendance record
  createAttendance: async (attendanceData) => {
    try {
      const response = await api.post('/attendances', attendanceData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Update attendance record
  updateAttendance: async (id, attendanceData) => {
    try {
      const response = await api.put(`/attendances/${id}`, attendanceData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Delete attendance record
  deleteAttendance: async (id) => {
    try {
      const response = await api.delete(`/attendances/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Get attendance by employee ID
  getAttendanceByEmployeeId: async (employeeId) => {
    try {
      const response = await api.get(`/attendances/employee/${employeeId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Get attendance by employee and date range
  getAttendanceByEmployeeAndDateRange: async (employeeId, startDate, endDate) => {
    try {
      const response = await api.get(
        `/attendances/employee/${employeeId}/range?startDate=${startDate}&endDate=${endDate}`
      );
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Get attendance by date
  getAttendanceByDate: async (date) => {
    try {
      const response = await api.get(`/attendances/date/${date}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Get attendance by status
  getAttendanceByStatus: async (status) => {
    try {
      const response = await api.get(`/attendances/status/${status}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Get monthly attendance summary
  getMonthlyAttendanceSummary: async (startDate, endDate) => {
    try {
      const response = await api.get(
        `/attendances/reports/monthly-summary?startDate=${startDate}&endDate=${endDate}`
      );
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Get daily attendance report
  getDailyAttendanceReport: async (date) => {
    try {
      const response = await api.get(`/attendances/reports/daily?date=${date}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },
};

export default attendanceService;
