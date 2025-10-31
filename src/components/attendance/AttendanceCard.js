// src/components/attendance/AttendanceCard.js - COMPLETELY REWRITTEN
import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  Box,
  Chip,
  Divider,
  Grid,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Paper,
} from '@mui/material';
import {
  Person as PersonIcon,
  CalendarToday as CalendarIcon,
  Schedule as TimeIcon,
  TrendingUp as TrendingIcon,
  AccessTime as OvertimeIcon,
  CheckCircle as StatusIcon,
  Work as WorkIcon,
} from '@mui/icons-material';
import { dataHelpers } from '../../utils/dataHelpers';
import { attendanceHelpers } from '../../utils/attendanceHelpers';

const AttendanceCard = ({ attendance }) => {
  const getStatusColor = (status) => {
    return attendanceHelpers.getAttendanceStatusColor(status);
  };

  const calculateTotalHours = () => {
    return attendanceHelpers.calculateHoursWorked(
      attendance.checkIn,
      attendance.checkOut,
      attendance.hoursWorked
    );
  };

  const getEmployeeName = () => {
    return dataHelpers.getEmployeeName(attendance);
  };

  const getEmployeeDetails = () => {
    const department = dataHelpers.getEmployeeDepartment(attendance);
    const position = attendance.employee?.position ? attendance.employee.position.replace('_', ' ') : 'N/A';
    return `${department} • ${position}`;
  };

  return (
    <Card sx={{ maxWidth: 600, margin: 'auto', boxShadow: 3 }}>
      <CardContent>
        {/* Header */}
        <Box sx={{ textAlign: 'center', mb: 3 }}>
          <Typography variant="h5" gutterBottom fontWeight="bold" color="primary.main">
            Attendance Details
          </Typography>
          <Chip
            icon={<StatusIcon />}
            label={attendance.status ? attendance.status.replace('_', ' ') : 'UNKNOWN'}
            color={getStatusColor(attendance.status)}
            sx={{ mb: 1, fontWeight: 'bold' }}
            size="medium"
          />
          <Typography variant="body2" color="textSecondary">
            Record ID: {attendance.id}
          </Typography>
        </Box>

        <Divider sx={{ my: 2 }} />

        {/* Employee Information */}
        <Paper sx={{ p: 2, mb: 3, bgcolor: 'background.default' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
            <PersonIcon color="primary" sx={{ mr: 2, fontSize: 32 }} />
            <Box>
              <Typography variant="h6" fontWeight="bold" color="primary.main">
                {getEmployeeName()}
              </Typography>
              <Typography variant="body2" color="textSecondary">
                {getEmployeeDetails()}
              </Typography>
            </Box>
          </Box>
        </Paper>

        {/* Attendance Details */}
        <Grid container spacing={2}>
          {/* Date and Status */}
          <Grid item xs={12} sm={6}>
            <Paper sx={{ p: 2, height: '100%' }}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                <CalendarIcon color="action" sx={{ mr: 1 }} />
                <Typography variant="subtitle2" fontWeight="bold">
                  Date Information
                </Typography>
              </Box>
              <Typography variant="body2" color="textSecondary">
                {attendance.attendanceDate ?
                  new Date(attendance.attendanceDate).toLocaleDateString('en-US', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  }) : 'N/A'
                }
              </Typography>
            </Paper>
          </Grid>

          <Grid item xs={12} sm={6}>
            <Paper sx={{ p: 2, height: '100%' }}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                <WorkIcon color="action" sx={{ mr: 1 }} />
                <Typography variant="subtitle2" fontWeight="bold">
                  Work Status
                </Typography>
              </Box>
              <Chip
                label={attendance.status ? attendance.status.replace('_', ' ') : 'UNKNOWN'}
                color={getStatusColor(attendance.status)}
                size="small"
                variant="outlined"
              />
            </Paper>
          </Grid>

          {/* Time Information */}
          <Grid item xs={12} sm={6}>
            <Paper sx={{ p: 2 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                <TimeIcon color="action" sx={{ mr: 1 }} />
                <Typography variant="subtitle2" fontWeight="bold">
                  Time Record
                </Typography>
              </Box>
              <Box sx={{ pl: 3 }}>
                <Typography variant="body2" gutterBottom>
                  <strong>Check In:</strong> {attendanceHelpers.formatTime(attendance.checkIn)}
                </Typography>
                <Typography variant="body2">
                  <strong>Check Out:</strong> {attendanceHelpers.formatTime(attendance.checkOut)}
                </Typography>
              </Box>
            </Paper>
          </Grid>

          <Grid item xs={12} sm={6}>
            <Paper sx={{ p: 2 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                <TrendingIcon color="action" sx={{ mr: 1 }} />
                <Typography variant="subtitle2" fontWeight="bold">
                  Hours Summary
                </Typography>
              </Box>
              <Box sx={{ pl: 3 }}>
                <Typography variant="body2" gutterBottom color="primary.main" fontWeight="bold">
                  <strong>Hours Worked:</strong> {calculateTotalHours()}
                </Typography>
                {attendance.overtimeHours > 0 && (
                  <Typography variant="body2" color="warning.main" fontWeight="bold">
                    <strong>Overtime:</strong> {attendance.overtimeHours}h
                  </Typography>
                )}
              </Box>
            </Paper>
          </Grid>
        </Grid>

        {/* Summary Box */}
        <Paper
          sx={{
            mt: 3,
            p: 2,
            bgcolor: `${getStatusColor(attendance.status)}.light`,
            border: 2,
            borderColor: `${getStatusColor(attendance.status)}.main`,
            borderRadius: 2
          }}
        >
          <Typography variant="subtitle1" fontWeight="bold" gutterBottom color={`${getStatusColor(attendance.status)}.dark`}>
            Attendance Summary
          </Typography>
          <Typography variant="body2" color={`${getStatusColor(attendance.status)}.dark`}>
            {getEmployeeName()} was marked as <strong>{attendance.status ? attendance.status.toLowerCase().replace('_', ' ') : 'unknown'}</strong> on{' '}
            {attendance.attendanceDate ? new Date(attendance.attendanceDate).toLocaleDateString() : 'unknown date'}.
            {attendance.checkIn && attendance.checkOut && (
              <> They worked a total of <strong>{calculateTotalHours()}</strong></>
            )}
            {attendance.overtimeHours > 0 && (
              <> with <strong>{attendance.overtimeHours}h overtime</strong></>
            )}
            .
          </Typography>
        </Paper>
      </CardContent>
    </Card>
  );
};

export default AttendanceCard;
