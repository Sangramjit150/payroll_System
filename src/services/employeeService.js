// src/services/employeeService.js
import api from './api';

const employeeService = {
  // Get all employees
  getAllEmployees: async () => {
    try {
      const response = await api.get('/employees');
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Get employee by ID
  getEmployeeById: async (id) => {
    try {
      const response = await api.get(`/employees/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Create new employee
  createEmployee: async (employeeData) => {
    try {
      const response = await api.post('/employees', employeeData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Update employee
  updateEmployee: async (id, employeeData) => {
    try {
      const response = await api.put(`/employees/${id}`, employeeData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Delete employee
  deleteEmployee: async (id) => {
    try {
      const response = await api.delete(`/employees/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Get employees by department
  getEmployeesByDepartment: async (department) => {
    try {
      const response = await api.get(`/employees/department/${department}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Search employees by name
  searchEmployees: async (name) => {
    try {
      const response = await api.get(`/employees/search?name=${name}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Get employees without payroll for period
  getEmployeesWithoutPayroll: async (payPeriod) => {
    try {
      const response = await api.get(`/employees/without-payroll?payPeriod=${payPeriod}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Get employee by email
  getEmployeeByEmail: async (email) => {
    try {
      const response = await api.get(`/employees/email/${email}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Get department-wise salary summary
  getDepartmentSalarySummary: async () => {
    try {
      const response = await api.get('/employees/reports/department-summary');
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },
};

export default employeeService;
