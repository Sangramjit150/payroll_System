// Updated EmployeesPage.js with Backend Search
import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Button,
  Box,
  TextField,
  Grid,
  Paper,
  Dialog,
} from '@mui/material';
import { Add as AddIcon, Search as SearchIcon } from '@mui/icons-material';
import EmployeeList from '../components/employees/EmployeeList';
import EmployeeForm from '../components/employees/EmployeeForm';
import EmployeeCard from '../components/employees/EmployeeCard';
import employeeService from '../services/employeeService';

const EmployeesPage = () => {
  const [formOpen, setFormOpen] = useState(false);
  const [viewDialogOpen, setViewDialogOpen] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (searchTerm.trim() === '') {
      fetchAllEmployees();
    } else {
      // Debounce search to avoid too many API calls
      const timeoutId = setTimeout(() => {
        searchEmployees(searchTerm);
      }, 500);
      return () => clearTimeout(timeoutId);
    }
  }, [searchTerm]);

  const fetchAllEmployees = async () => {
    try {
      setLoading(true);
      const data = await employeeService.getAllEmployees();
      setEmployees(data);
    } catch (error) {
      console.error('Error fetching employees:', error);
    } finally {
      setLoading(false);
    }
  };

  const searchEmployees = async (term) => {
    try {
      setLoading(true);
      const data = await employeeService.searchEmployees(term);
      setEmployees(data);
    } catch (error) {
      console.error('Error searching employees:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddEmployee = () => {
    setSelectedEmployee(null);
    setFormOpen(true);
  };

  const handleEditEmployee = (employee) => {
    setSelectedEmployee(employee);
    setFormOpen(true);
  };

  const handleViewEmployee = (employee) => {
    setSelectedEmployee(employee);
    setViewDialogOpen(true);
  };

  const handleSaveEmployee = () => {
    fetchAllEmployees(); // Refresh the list
  };

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  return (
    <Container maxWidth="xl" sx={{ mt: 4, mb: 4 }}>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom fontWeight="bold">
          Employee Management
        </Typography>
        <Typography variant="body1" color="textSecondary">
          Manage your organization's employees, their details, and information.
        </Typography>
      </Box>

      {/* Actions Bar */}
      <Paper sx={{ p: 2, mb: 3 }}>
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              placeholder="Search employees by name, email, department..."
              value={searchTerm}
              onChange={handleSearch}
              InputProps={{
                startAdornment: <SearchIcon color="action" sx={{ mr: 1 }} />,
              }}
            />
          </Grid>
          <Grid item xs={12} md={6} sx={{ textAlign: { md: 'right' } }}>
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={handleAddEmployee}
              size="large"
            >
              Add New Employee
            </Button>
          </Grid>
        </Grid>
      </Paper>

      {/* Employee List */}
      <EmployeeList
        onEdit={handleEditEmployee}
        onView={handleViewEmployee}
        employees={employees}
        loading={loading}
        searchTerm={searchTerm}
      />

      {/* Employee Form Dialog */}
      <EmployeeForm
        open={formOpen}
        onClose={() => setFormOpen(false)}
        employee={selectedEmployee}
        onSave={handleSaveEmployee}
      />

      {/* Employee View Dialog */}
      <Dialog
        open={viewDialogOpen}
        onClose={() => setViewDialogOpen(false)}
        maxWidth="sm"
        fullWidth
      >
        <Box sx={{ p: 3 }}>
          {selectedEmployee && <EmployeeCard employee={selectedEmployee} />}
          <Box sx={{ mt: 2, textAlign: 'center' }}>
            <Button
              onClick={() => setViewDialogOpen(false)}
              variant="outlined"
            >
              Close
            </Button>
          </Box>
        </Box>
      </Dialog>
    </Container>
  );
};

export default EmployeesPage;
