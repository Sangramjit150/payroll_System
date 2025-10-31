// src/components/attendance/AttendanceList.js - COMPLETELY REWRITTEN
import React, { useState, useEffect, useCallback } from 'react';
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
  Alert,
  CircularProgress,
} from '@mui/material';
import {
  Visibility as ViewIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  CheckCircle as PresentIcon,
  Cancel as AbsentIcon,
  WatchLater as LateIcon,
  AccessTime as HalfDayIcon,
  BeachAccess as HolidayIcon,
} from '@mui/icons-material';
import attendanceService from '../../services/attendanceService';
import { dataHelpers } from '../../utils/dataHelpers';
import { attendanceHelpers } from '../../utils/attendanceHelpers';
import enhancedAttendanceService from '../../services/enhancedAttendanceService';

const AttendanceList = ({ onEdit, onView, refresh, dateFilter, statusFilter = 'ALL' }) => {
  const [attendances, setAttendances] = useState([]);
  const [filteredAttendances, setFilteredAttendances] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Fetch attendances with error handling
  // In AttendanceList.js - UPDATE THE IMPORT AND FETCH


// Update the fetchAttendances function:
const fetchAttendances = useCallback(async () => {
  try {
    setLoading(true);
    setError('');
    let data;

    if (dateFilter) {
      // For date filtering, use original service (or enhance this too)
      data = await attendanceService.getAttendanceByDate(dateFilter);
      // We'll need to enhance this data too - for now, let's focus on the main list
    } else {
      // Use enhanced service for main list
      data = await enhancedAttendanceService.getAllAttendancesWithEmployees();
    }

    console.log('Enhanced attendances fetched:', data);
    setAttendances(data);
  } catch (err) {
    console.error('Error in fetchAttendances:', err);
    setError('Failed to load attendance data. Please check your backend connection.');
    setAttendances([]);
  } finally {
    setLoading(false);
  }
}, [dateFilter]);

  useEffect(() => {
    fetchAttendances();
  }, [fetchAttendances, refresh]);

  // Filter attendances based on status
  useEffect(() => {
    if (statusFilter === 'ALL') {
      setFilteredAttendances(attendances);
    } else {
      const filtered = attendances.filter(attendance =>
        attendance.status === statusFilter
      );
      setFilteredAttendances(filtered);
    }
  }, [attendances, statusFilter]);

  const handleDelete = async (attendanceId) => {
    if (window.confirm('Are you sure you want to delete this attendance record?')) {
      try {
        await attendanceService.deleteAttendance(attendanceId);
        fetchAttendances(); // Refresh the list
      } catch (error) {
        console.error('Error deleting attendance:', error);
        alert('Failed to delete attendance record');
      }
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'PRESENT': return <PresentIcon fontSize="small" />;
      case 'ABSENT': return <AbsentIcon fontSize="small" />;
      case 'LATE': return <LateIcon fontSize="small" />;
      case 'HALF_DAY': return <HalfDayIcon fontSize="small" />;
      case 'HOLIDAY': return <HolidayIcon fontSize="small" />;
      default: return <PresentIcon fontSize="small" />;
    }
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="200px">
        <CircularProgress />
        <Typography sx={{ ml: 2 }}>Loading attendance records...</Typography>
      </Box>
    );
  }

  if (error) {
    return (
      <Alert severity="error" sx={{ mb: 2 }}>
        {error}
      </Alert>
    );
  }

  return (
    <TableContainer component={Paper}>
      <Table sx={{ minWidth: 650 }} aria-label="attendance table">
        <TableHead>
          <TableRow>
            <TableCell><strong>Employee</strong></TableCell>
            <TableCell><strong>Date</strong></TableCell>
            <TableCell><strong>Check In</strong></TableCell>
            <TableCell><strong>Check Out</strong></TableCell>
            <TableCell><strong>Hours Worked</strong></TableCell>
            <TableCell><strong>Overtime</strong></TableCell>
            <TableCell><strong>Status</strong></TableCell>
            <TableCell><strong>Actions</strong></TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {filteredAttendances.map((attendance) => (
            <TableRow key={attendance.id} hover>
              <TableCell>
                <Box>
                  <Typography variant="subtitle2" fontWeight="bold">
                    {dataHelpers.getEmployeeName(attendance)}
                  </Typography>
                  <Typography variant="body2" color="textSecondary">
                    {dataHelpers.getEmployeeDepartment(attendance)}
                  </Typography>
                </Box>
              </TableCell>
              <TableCell>
                <Typography variant="body2" fontWeight="medium">
                  {attendance.attendanceDate ? new Date(attendance.attendanceDate).toLocaleDateString() : 'N/A'}
                </Typography>
              </TableCell>
              <TableCell>
                <Typography variant="body2">
                  {attendanceHelpers.formatTime(attendance.checkIn)}
                </Typography>
              </TableCell>
              <TableCell>
                <Typography variant="body2">
                  {attendanceHelpers.formatTime(attendance.checkOut)}
                </Typography>
              </TableCell>
              <TableCell>
                <Typography variant="body2" fontWeight="medium">
                  {attendanceHelpers.calculateHoursWorked(attendance.checkIn, attendance.checkOut, attendance.hoursWorked)}
                </Typography>
              </TableCell>
              <TableCell>
                <Typography variant="body2" color="warning.main">
                  {attendance.overtimeHours > 0 ? `${attendance.overtimeHours}h` : '--'}
                </Typography>
              </TableCell>
              <TableCell>
                <Chip
                  icon={getStatusIcon(attendance.status)}
                  label={attendance.status ? attendance.status.replace('_', ' ') : 'UNKNOWN'}
                  color={attendanceHelpers.getAttendanceStatusColor(attendance.status)}
                  size="small"
                />
              </TableCell>
              <TableCell>
                <Box sx={{ display: 'flex', gap: 1 }}>
                  <Tooltip title="View Details">
                    <IconButton
                      size="small"
                      color="info"
                      onClick={() => onView(attendance)}
                    >
                      <ViewIcon />
                    </IconButton>
                  </Tooltip>
                  <Tooltip title="Edit Record">
                    <IconButton
                      size="small"
                      color="primary"
                      onClick={() => onEdit(attendance)}
                    >
                      <EditIcon />
                    </IconButton>
                  </Tooltip>
                  <Tooltip title="Delete Record">
                    <IconButton
                      size="small"
                      color="error"
                      onClick={() => handleDelete(attendance.id)}
                    >
                      <DeleteIcon />
                    </IconButton>
                  </Tooltip>
                </Box>
              </TableCell>
            </TableRow>
          ))}
          {filteredAttendances.length === 0 && (
            <TableRow>
              <TableCell colSpan={8} align="center" sx={{ py: 3 }}>
                <Typography color="textSecondary">
                  {dateFilter
                    ? `No attendance records found for ${new Date(dateFilter).toLocaleDateString()}`
                    : statusFilter !== 'ALL'
                    ? `No ${statusFilter.toLowerCase()} records found`
                    : 'No attendance records found. Add your first record to get started!'
                  }
                </Typography>
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default AttendanceList;
