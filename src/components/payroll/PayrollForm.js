// src/components/payroll/PayrollForm.js
import React, { useState, useEffect, useCallback } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Grid,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Box,
  Alert,
  Typography,
  CircularProgress,
} from '@mui/material';
import {
  Person as PersonIcon,
  CalendarToday as CalendarIcon,
  AttachMoney as MoneyIcon,
} from '@mui/icons-material';
import employeeService from '../../services/employeeService';
import payrollService from '../../services/payrollService';
import { dataHelpers } from '../../utils/dataHelpers';

const PayrollForm = ({ open, onClose, onSave }) => {
  const [employees, setEmployees] = useState([]);
  const [selectedEmployee, setSelectedEmployee] = useState('');
  const [payPeriod, setPayPeriod] = useState('');
  const [loading, setLoading] = useState(false);
  const [employeesLoading, setEmployeesLoading] = useState(true);
  const [error, setError] = useState('');
  const [employeeDetails, setEmployeeDetails] = useState(null);

  // Fetch employees when dialog opens
  const fetchEmployees = useCallback(async () => {
    try {
      setEmployeesLoading(true);
      setError('');
      const data = await employeeService.getAllEmployees();
      console.log('Fetched employees:', data); // Debug log
      setEmployees(data);
    } catch (err) {
      console.error('Error fetching employees:', err);
      setError('Failed to load employees. Please check your backend connection.');
    } finally {
      setEmployeesLoading(false);
    }
  }, []);

  useEffect(() => {
    if (open) {
      fetchEmployees();
      // Set default pay period to current month
      const now = new Date();
      const currentMonth = now.toISOString().slice(0, 7);
      setPayPeriod(currentMonth);
      // Reset form
      setSelectedEmployee('');
      setEmployeeDetails(null);
      setError('');
    }
  }, [open, fetchEmployees]);

  // Update employee details when selection changes
  useEffect(() => {
    if (selectedEmployee && employees.length > 0) {
      const employee = employees.find(emp => emp.id === selectedEmployee);
      setEmployeeDetails(employee);
    } else {
      setEmployeeDetails(null);
    }
  }, [selectedEmployee, employees]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!selectedEmployee) {
      setError('Please select an employee');
      return;
    }

    if (!payPeriod) {
      setError('Please select a pay period');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const result = await payrollService.generatePayroll(selectedEmployee, payPeriod);
      console.log('Payroll generation result:', result);
      onSave();
      onClose();
      // Reset form
      setSelectedEmployee('');
      setEmployeeDetails(null);
    } catch (error) {
      console.error('Error generating payroll:', error);
      setError(error.message || 'Failed to generate payroll. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const generatePayPeriods = () => {
    const periods = [];
    const now = new Date();

    // Generate last 12 months
    for (let i = 0; i < 12; i++) {
      const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const period = date.toISOString().slice(0, 7);
      const displayName = date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long'
      });
      periods.push({ period, displayName });
    }

    return periods;
  };

  const handleClose = () => {
    setSelectedEmployee('');
    setEmployeeDetails(null);
    setError('');
    onClose();
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <DialogTitle sx={{ borderBottom: 1, borderColor: 'divider', pb: 2 }}>
        <Typography variant="h6" component="div" sx={{ display: 'flex', alignItems: 'center' }}>
          <MoneyIcon sx={{ mr: 1, color: 'primary.main' }} />
          Generate Payroll
        </Typography>
      </DialogTitle>

      <form onSubmit={handleSubmit}>
        <DialogContent sx={{ pt: 3 }}>
          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}

          <Grid container spacing={3}>
            {/* Employee Selection */}
            <Grid item xs={12}>
              <FormControl fullWidth required error={!selectedEmployee && !!error}>
                <InputLabel>Select Employee</InputLabel>
                <Select
                  value={selectedEmployee}
                  onChange={(e) => setSelectedEmployee(e.target.value)}
                  label="Select Employee"
                  disabled={employeesLoading}
                  startAdornment={employeesLoading ? <CircularProgress size={20} sx={{ mr: 1 }} /> : null}
                >
                  {employees.map((employee) => (
                    <MenuItem key={employee.id} value={employee.id}>
                      <Box>
                        <Typography variant="body1" fontWeight="medium">
                          {dataHelpers.getEmployeeName(employee)}
                        </Typography>
                        <Typography variant="body2" color="textSecondary">
                          {dataHelpers.getEmployeeDepartment(employee)} • {dataHelpers.formatCurrency(employee.baseSalary)}
                        </Typography>
                      </Box>
                    </MenuItem>
                  ))}
                </Select>
                {employeesLoading && (
                  <Typography variant="caption" color="textSecondary" sx={{ mt: 1 }}>
                    Loading employees...
                  </Typography>
                )}
              </FormControl>
            </Grid>

            {/* Pay Period Selection */}
            <Grid item xs={12}>
              <FormControl fullWidth required>
                <InputLabel>Pay Period</InputLabel>
                <Select
                  value={payPeriod}
                  onChange={(e) => setPayPeriod(e.target.value)}
                  label="Pay Period"
                >
                  {generatePayPeriods().map(({ period, displayName }) => (
                    <MenuItem key={period} value={period}>
                      {displayName}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>

            {/* Employee Details Preview */}
            {employeeDetails && (
              <Grid item xs={12}>
                <Box
                  sx={{
                    p: 2,
                    bgcolor: 'background.default',
                    borderRadius: 2,
                    border: 1,
                    borderColor: 'divider'
                  }}
                >
                  <Typography variant="subtitle1" fontWeight="bold" gutterBottom sx={{ display: 'flex', alignItems: 'center' }}>
                    <PersonIcon sx={{ mr: 1, color: 'primary.main' }} />
                    Employee Details
                  </Typography>

                  <Grid container spacing={1}>
                    <Grid item xs={12}>
                      <Typography variant="body2">
                        <strong>Name:</strong> {dataHelpers.getEmployeeName(employeeDetails)}
                      </Typography>
                    </Grid>
                    <Grid item xs={12}>
                      <Typography variant="body2">
                        <strong>Department:</strong> {dataHelpers.getEmployeeDepartment(employeeDetails)}
                      </Typography>
                    </Grid>
                    <Grid item xs={12}>
                      <Typography variant="body2">
                        <strong>Position:</strong> {employeeDetails.position ? employeeDetails.position.replace('_', ' ') : 'N/A'}
                      </Typography>
                    </Grid>
                    <Grid item xs={12}>
                      <Typography variant="body2" fontWeight="bold" color="primary.main">
                        <strong>Base Salary:</strong> {dataHelpers.formatCurrency(employeeDetails.baseSalary)}
                      </Typography>
                    </Grid>
                  </Grid>
                </Box>
              </Grid>
            )}

            {/* Pay Period Preview */}
            {payPeriod && (
              <Grid item xs={12}>
                <Box
                  sx={{
                    p: 2,
                    bgcolor: 'primary.light',
                    borderRadius: 2,
                    color: 'primary.contrastText'
                  }}
                >
                  <Typography variant="subtitle1" fontWeight="bold" gutterBottom sx={{ display: 'flex', alignItems: 'center' }}>
                    <CalendarIcon sx={{ mr: 1 }} />
                    Payroll Summary
                  </Typography>
                  <Typography variant="body2">
                    Generating payroll for: <strong>{payPeriod}</strong>
                  </Typography>
                  {employeeDetails && (
                    <Typography variant="body2" sx={{ mt: 1 }}>
                      Employee: <strong>{dataHelpers.getEmployeeName(employeeDetails)}</strong>
                    </Typography>
                  )}
                </Box>
              </Grid>
            )}
          </Grid>
        </DialogContent>

        <DialogActions sx={{ p: 3, borderTop: 1, borderColor: 'divider' }}>
          <Button
            onClick={handleClose}
            disabled={loading}
            variant="outlined"
          >
            Cancel
          </Button>
          <Button
            type="submit"
            variant="contained"
            disabled={loading || !selectedEmployee || !payPeriod}
            startIcon={loading ? <CircularProgress size={16} /> : null}
          >
            {loading ? 'Generating...' : 'Generate Payroll'}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};

export default PayrollForm;
