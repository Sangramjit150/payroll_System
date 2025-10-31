// src/components/attendance/AttendanceForm.js - COMPLETELY REWRITTEN
import React, { useState, useEffect, useCallback } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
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
  Paper,
} from '@mui/material';
import {
  Person as PersonIcon,
  CalendarToday as CalendarIcon,
  Schedule as TimeIcon,
  AccessTime as StatusIcon,
} from '@mui/icons-material';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { TimePicker } from '@mui/x-date-pickers/TimePicker';
import employeeService from '../../services/employeeService';
import attendanceService from '../../services/attendanceService';
import { dataHelpers } from '../../utils/dataHelpers';
import { attendanceHelpers } from '../../utils/attendanceHelpers';

const AttendanceForm = ({ open, onClose, attendance, onSave }) => {
  const [employees, setEmployees] = useState([]);
  const [formData, setFormData] = useState({
    employeeId: '',
    attendanceDate: new Date(),
    checkIn: null,
    checkOut: null,
    hoursWorked: '',
    overtimeHours: '',
    status: 'PRESENT',
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [employeesLoading, setEmployeesLoading] = useState(true);
  const [submitError, setSubmitError] = useState('');
  const [employeeDetails, setEmployeeDetails] = useState(null);

  // Fetch employees when dialog opens
  const fetchEmployees = useCallback(async () => {
    try {
      setEmployeesLoading(true);
      setSubmitError('');
      const data = await employeeService.getAllEmployees();
      setEmployees(data);
    } catch (err) {
      console.error('Error fetching employees:', err);
      setSubmitError('Failed to load employees. Please check your backend connection.');
    } finally {
      setEmployeesLoading(false);
    }
  }, []);

  useEffect(() => {
    if (open) {
      fetchEmployees();

      if (attendance) {
        // Edit mode - populate form with existing data
        setFormData({
          employeeId: attendance.employee?.id || attendance.employeeId || '',
          attendanceDate: new Date(attendance.attendanceDate),
          checkIn: attendance.checkIn ? new Date(`2000-01-01T${attendance.checkIn}`) : null,
          checkOut: attendance.checkOut ? new Date(`2000-01-01T${attendance.checkOut}`) : null,
          hoursWorked: attendance.hoursWorked || '',
          overtimeHours: attendance.overtimeHours || '',
          status: attendance.status || 'PRESENT',
        });
      } else {
        // Add mode - reset form
        setFormData({
          employeeId: '',
          attendanceDate: new Date(),
          checkIn: null,
          checkOut: null,
          hoursWorked: '',
          overtimeHours: '',
          status: 'PRESENT',
        });
      }
      setErrors({});
      setSubmitError('');
    }
  }, [attendance, open, fetchEmployees]);

  // Update employee details when selection changes
  useEffect(() => {
    if (formData.employeeId && employees.length > 0) {
      const employee = employees.find(emp => emp.id === formData.employeeId);
      setEmployeeDetails(employee);
    } else {
      setEmployeeDetails(null);
    }
  }, [formData.employeeId, employees]);

  const handleChange = (name, value) => {
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Clear errors when user makes changes
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
    if (submitError) {
      setSubmitError('');
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.employeeId) newErrors.employeeId = 'Employee is required';
    if (!formData.attendanceDate) newErrors.attendanceDate = 'Date is required';
    if (!formData.status) newErrors.status = 'Status is required';

    // Validate time logic
    if (formData.checkIn && formData.checkOut && formData.checkIn > formData.checkOut) {
      newErrors.checkOut = 'Check-out time cannot be before check-in time';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setLoading(true);
    setSubmitError('');

    try {
      const attendanceData = {
        employee: { id: formData.employeeId },
        attendanceDate: formData.attendanceDate,
        checkIn: formData.checkIn ? formData.checkIn : null,
        checkOut: formData.checkOut ? formData.checkOut : null,
        hoursWorked: formData.hoursWorked ? parseFloat(formData.hoursWorked) : null,
        overtimeHours: formData.overtimeHours ? parseFloat(formData.overtimeHours) : 0,
        status: formData.status,
      };

      console.log('Submitting attendance data:', attendanceData);

      if (attendance) {
        // Update existing attendance
        await attendanceService.updateAttendance(attendance.id, attendanceData);
      } else {
        // Create new attendance
        await attendanceService.createAttendance(attendanceData);
      }

      onSave(); // Notify parent to refresh
      onClose(); // Close dialog
    } catch (error) {
      console.error('Error saving attendance:', error);
      setSubmitError(error.message || 'Failed to save attendance record. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setFormData({
      employeeId: '',
      attendanceDate: new Date(),
      checkIn: null,
      checkOut: null,
      hoursWorked: '',
      overtimeHours: '',
      status: 'PRESENT',
    });
    setErrors({});
    setSubmitError('');
    onClose();
  };

  return (
    <LocalizationProvider dateAdapter={AdapterDateFns}>
      <Dialog open={open} onClose={handleClose} maxWidth="md" fullWidth>
        <DialogTitle sx={{ borderBottom: 1, borderColor: 'divider', pb: 2 }}>
          <Typography variant="h6" component="div" sx={{ display: 'flex', alignItems: 'center' }}>
            <TimeIcon sx={{ mr: 1, color: 'primary.main' }} />
            {attendance ? 'Edit Attendance Record' : 'Add Attendance Record'}
          </Typography>
        </DialogTitle>

        <form onSubmit={handleSubmit}>
          <DialogContent sx={{ pt: 3 }}>
            {submitError && (
              <Alert severity="error" sx={{ mb: 2 }}>
                {submitError}
              </Alert>
            )}

            <Grid container spacing={3}>
              {/* Employee Selection */}
              <Grid item xs={12}>
                <FormControl fullWidth required error={!!errors.employeeId}>
                  <InputLabel>Select Employee</InputLabel>
                  <Select
                    value={formData.employeeId}
                    onChange={(e) => handleChange('employeeId', e.target.value)}
                    label="Select Employee"
                    disabled={employeesLoading}
                  >
                    {employees.map((employee) => (
                      <MenuItem key={employee.id} value={employee.id}>
                        <Box>
                          <Typography variant="body1" fontWeight="medium">
                            {dataHelpers.getEmployeeName(employee)}
                          </Typography>
                          <Typography variant="body2" color="textSecondary">
                            {dataHelpers.getEmployeeDepartment(employee)} • {employee.position ? employee.position.replace('_', ' ') : 'N/A'}
                          </Typography>
                        </Box>
                      </MenuItem>
                    ))}
                  </Select>
                  {employeesLoading && (
                    <Box sx={{ display: 'flex', alignItems: 'center', mt: 1 }}>
                      <CircularProgress size={16} sx={{ mr: 1 }} />
                      <Typography variant="caption" color="textSecondary">
                        Loading employees...
                      </Typography>
                    </Box>
                  )}
                </FormControl>
              </Grid>

              {/* Date and Status */}
              <Grid item xs={12} sm={6}>
                <DatePicker
                  label="Attendance Date"
                  value={formData.attendanceDate}
                  onChange={(date) => handleChange('attendanceDate', date)}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      fullWidth
                      required
                      error={!!errors.attendanceDate}
                      helperText={errors.attendanceDate}
                    />
                  )}
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <FormControl fullWidth required error={!!errors.status}>
                  <InputLabel>Status</InputLabel>
                  <Select
                    value={formData.status}
                    onChange={(e) => handleChange('status', e.target.value)}
                    label="Status"
                  >
                    {attendanceHelpers.getStatusOptions().map((option) => (
                      <MenuItem key={option.value} value={option.value}>
                        {option.label}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>

              {/* Time Inputs */}
              <Grid item xs={12} sm={6}>
                <TimePicker
                  label="Check In Time"
                  value={formData.checkIn}
                  onChange={(time) => handleChange('checkIn', time)}
                  renderInput={(params) => (
                    <TextField {...params} fullWidth />
                  )}
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <TimePicker
                  label="Check Out Time"
                  value={formData.checkOut}
                  onChange={(time) => handleChange('checkOut', time)}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      fullWidth
                      error={!!errors.checkOut}
                      helperText={errors.checkOut}
                    />
                  )}
                />
              </Grid>

              {/* Hours Inputs */}
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Hours Worked"
                  type="number"
                  value={formData.hoursWorked}
                  onChange={(e) => handleChange('hoursWorked', e.target.value)}
                  InputProps={{
                    endAdornment: <Box sx={{ ml: 1, color: 'text.secondary' }}>hours</Box>,
                  }}
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Overtime Hours"
                  type="number"
                  value={formData.overtimeHours}
                  onChange={(e) => handleChange('overtimeHours', e.target.value)}
                  InputProps={{
                    endAdornment: <Box sx={{ ml: 1, color: 'text.secondary' }}>hours</Box>,
                  }}
                />
              </Grid>

              {/* Employee Details Preview */}
              {employeeDetails && (
                <Grid item xs={12}>
                  <Paper sx={{ p: 2, bgcolor: 'background.default' }}>
                    <Typography variant="subtitle1" fontWeight="bold" gutterBottom sx={{ display: 'flex', alignItems: 'center' }}>
                      <PersonIcon sx={{ mr: 1, color: 'primary.main' }} />
                      Employee Details
                    </Typography>
                    <Grid container spacing={1}>
                      <Grid item xs={12} sm={6}>
                        <Typography variant="body2">
                          <strong>Name:</strong> {dataHelpers.getEmployeeName(employeeDetails)}
                        </Typography>
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <Typography variant="body2">
                          <strong>Department:</strong> {dataHelpers.getEmployeeDepartment(employeeDetails)}
                        </Typography>
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <Typography variant="body2">
                          <strong>Position:</strong> {employeeDetails.position ? employeeDetails.position.replace('_', ' ') : 'N/A'}
                        </Typography>
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <Typography variant="body2">
                          <strong>Base Salary:</strong> {dataHelpers.formatCurrency(employeeDetails.baseSalary)}
                        </Typography>
                      </Grid>
                    </Grid>
                  </Paper>
                </Grid>
              )}

              {/* Time Summary Preview */}
              {(formData.checkIn || formData.checkOut) && (
                <Grid item xs={12}>
                  <Paper sx={{ p: 2, bgcolor: 'primary.light', color: 'primary.contrastText' }}>
                    <Typography variant="subtitle1" fontWeight="bold" gutterBottom sx={{ display: 'flex', alignItems: 'center' }}>
                      <CalendarIcon sx={{ mr: 1 }} />
                      Time Summary
                    </Typography>
                    <Typography variant="body2">
                      Check In: {formData.checkIn ? formData.checkIn.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'Not set'}
                    </Typography>
                    <Typography variant="body2">
                      Check Out: {formData.checkOut ? formData.checkOut.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'Not set'}
                    </Typography>
                    {formData.checkIn && formData.checkOut && (
                      <Typography variant="body2" fontWeight="bold" sx={{ mt: 1 }}>
                        Total Hours: {attendanceHelpers.calculateHoursWorked(
                          formData.checkIn.toTimeString().split(' ')[0],
                          formData.checkOut.toTimeString().split(' ')[0]
                        )}
                      </Typography>
                    )}
                  </Paper>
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
              disabled={loading || !formData.employeeId}
              startIcon={loading ? <CircularProgress size={16} /> : null}
            >
              {loading ? 'Saving...' : (attendance ? 'Update' : 'Add')} Record
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </LocalizationProvider>
  );
};

export default AttendanceForm;
