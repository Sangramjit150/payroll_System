// src/components/employees/EmployeeList.js
import React, { useState, useEffect } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Chip,
  Box,
  Typography,
  Tooltip,
} from '@mui/material';
import {
  Edit as EditIcon,
  Delete as DeleteIcon,
  Visibility as ViewIcon,
} from '@mui/icons-material';
import employeeService from '../../services/employeeService';

const EmployeeList = ({ onEdit, onView, refresh, searchTerm = '' }) => {
  const [employees, setEmployees] = useState([]);
  const [filteredEmployees, setFilteredEmployees] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchEmployees();
  }, [refresh]);

  useEffect(() => {
    // Filter employees based on search term
    if (searchTerm.trim() === '') {
      setFilteredEmployees(employees);
    } else {
      const filtered = employees.filter(employee =>
        `${employee.firstName} ${employee.lastName}`
          .toLowerCase()
          .includes(searchTerm.toLowerCase()) ||
        employee.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        employee.department?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        employee.position?.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredEmployees(filtered);
    }
  }, [searchTerm, employees]);

  const fetchEmployees = async () => {
    try {
      setLoading(true);
      const data = await employeeService.getAllEmployees();
      setEmployees(data);
      setFilteredEmployees(data); // Initialize filtered list
    } catch (error) {
      console.error('Error fetching employees:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (employeeId) => {
    if (window.confirm('Are you sure you want to delete this employee?')) {
      try {
        await employeeService.deleteEmployee(employeeId);
        fetchEmployees(); // Refresh the list
      } catch (error) {
        console.error('Error deleting employee:', error);
        alert('Failed to delete employee');
      }
    }
  };

  const getDepartmentColor = (department) => {
    const colors = {
      HR: 'primary',
      FINANCE: 'success',
      ENGINEERING: 'warning',
      MARKETING: 'info',
      SALES: 'secondary',
      OPERATIONS: 'default',
      IT: 'error',
      CUSTOMER_SERVICE: 'success',
    };
    return colors[department] || 'default';
  };

  const formatSalary = (salary) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(salary);
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="200px">
        <Typography>Loading employees...</Typography>
      </Box>
    );
  }

  return (
    <TableContainer component={Paper}>
      <Table sx={{ minWidth: 650 }} aria-label="employee table">
        <TableHead>
          <TableRow>
            <TableCell><strong>Employee</strong></TableCell>
            <TableCell><strong>Department</strong></TableCell>
            <TableCell><strong>Position</strong></TableCell>
            <TableCell><strong>Salary</strong></TableCell>
            <TableCell><strong>Hire Date</strong></TableCell>
            <TableCell><strong>Contact</strong></TableCell>
            <TableCell><strong>Actions</strong></TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {filteredEmployees.map((employee) => (
            <TableRow key={employee.id} hover>
              <TableCell>
                <Box>
                  <Typography variant="subtitle2" fontWeight="bold">
                    {employee.firstName} {employee.lastName}
                  </Typography>
                  <Typography variant="body2" color="textSecondary">
                    ID: {employee.id}
                  </Typography>
                </Box>
              </TableCell>
              <TableCell>
                <Chip
                  label={employee.department?.replace('_', ' ') || 'N/A'}
                  color={getDepartmentColor(employee.department)}
                  size="small"
                />
              </TableCell>
              <TableCell>
                <Typography variant="body2">
                  {employee.position?.replace('_', ' ') || 'N/A'}
                </Typography>
              </TableCell>
              <TableCell>
                <Typography variant="body2" fontWeight="medium">
                  {formatSalary(employee.baseSalary)}
                </Typography>
              </TableCell>
              <TableCell>
                <Typography variant="body2">
                  {new Date(employee.hireDate).toLocaleDateString()}
                </Typography>
              </TableCell>
              <TableCell>
                <Box>
                  <Typography variant="body2">{employee.email}</Typography>
                  <Typography variant="body2" color="textSecondary">
                    {employee.phoneNumber || 'No phone'}
                  </Typography>
                </Box>
              </TableCell>
              <TableCell>
                <Box sx={{ display: 'flex', gap: 1 }}>
                  <Tooltip title="View Details">
                    <IconButton
                      size="small"
                      color="info"
                      onClick={() => onView(employee)}
                    >
                      <ViewIcon />
                    </IconButton>
                  </Tooltip>
                  <Tooltip title="Edit Employee">
                    <IconButton
                      size="small"
                      color="primary"
                      onClick={() => onEdit(employee)}
                    >
                      <EditIcon />
                    </IconButton>
                  </Tooltip>
                  <Tooltip title="Delete Employee">
                    <IconButton
                      size="small"
                      color="error"
                      onClick={() => handleDelete(employee.id)}
                    >
                      <DeleteIcon />
                    </IconButton>
                  </Tooltip>
                </Box>
              </TableCell>
            </TableRow>
          ))}
          {filteredEmployees.length === 0 && (
            <TableRow>
              <TableCell colSpan={7} align="center" sx={{ py: 3 }}>
                <Typography color="textSecondary">
                  {searchTerm ? `No employees found for "${searchTerm}"` : 'No employees found. Add your first employee to get started!'}
                </Typography>
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default EmployeeList;
