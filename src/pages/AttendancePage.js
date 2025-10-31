// src/pages/AttendancePage.js - COMPLETELY REWRITTEN
import React, { useState } from 'react';
import {
  Container,
  Typography,
  Button,
  Box,
  Paper,
  Dialog,
  Grid,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Alert,
  Chip,
} from '@mui/material';
import {
  Add as AddIcon,
  Today as TodayIcon,
  Refresh as RefreshIcon,
  FilterList as FilterIcon,
} from '@mui/icons-material';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import AttendanceList from '../components/attendance/AttendanceList';
import AttendanceForm from '../components/attendance/AttendanceForm';
import AttendanceCard from '../components/attendance/AttendanceCard';
import { attendanceHelpers } from '../utils/attendanceHelpers';

const AttendancePage = () => {
  const [formOpen, setFormOpen] = useState(false);
  const [viewDialogOpen, setViewDialogOpen] = useState(false);
  const [selectedAttendance, setSelectedAttendance] = useState(null);
  const [dateFilter, setDateFilter] = useState(null);
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [refresh, setRefresh] = useState(0);
  const [message, setMessage] = useState('');

  const handleAddAttendance = () => {
    setSelectedAttendance(null);
    setFormOpen(true);
    setMessage('');
  };

  const handleEditAttendance = (attendance) => {
    setSelectedAttendance(attendance);
    setFormOpen(true);
    setMessage('');
  };

  const handleViewAttendance = (attendance) => {
    setSelectedAttendance(attendance);
    setViewDialogOpen(true);
  };

  const handleSaveAttendance = () => {
    setRefresh(prev => prev + 1);
    setMessage('Attendance record saved successfully!');
    setTimeout(() => setMessage(''), 3000);
  };

  const handleRefresh = () => {
    setRefresh(prev => prev + 1);
    setMessage('Refreshing attendance data...');
    setTimeout(() => setMessage(''), 2000);
  };

  const handleTodayClick = () => {
    setDateFilter(new Date());
    setMessage(`Showing attendance for today`);
    setTimeout(() => setMessage(''), 2000);
  };

  const handleClearFilter = () => {
    setDateFilter(null);
    setStatusFilter('ALL');
    setMessage('Filters cleared');
    setTimeout(() => setMessage(''), 2000);
  };

  const getActiveFiltersCount = () => {
    let count = 0;
    if (dateFilter) count++;
    if (statusFilter !== 'ALL') count++;
    return count;
  };

  return (
    <LocalizationProvider dateAdapter={AdapterDateFns}>
      <Container maxWidth="xl" sx={{ mt: 4, mb: 4 }}>
        {/* Header */}
        <Box sx={{ mb: 4 }}>
          <Typography variant="h4" component="h1" gutterBottom fontWeight="bold" color="primary.main">
            Attendance Tracking
          </Typography>
          <Typography variant="body1" color="textSecondary">
            Track employee attendance, working hours, and manage attendance records in real-time.
          </Typography>
        </Box>

        {/* Messages */}
        {message && (
          <Alert severity="success" sx={{ mb: 3 }}>
            {message}
          </Alert>
        )}

        {/* Actions Bar */}
        <Paper sx={{ p: 3, mb: 3, boxShadow: 2 }}>
          <Grid container spacing={2} alignItems="center">
            {/* Filters */}
            <Grid item xs={12} md={8}>
              <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', flexWrap: 'wrap' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <FilterIcon color="action" />
                  <Typography variant="subtitle2" color="textSecondary">
                    Filters:
                  </Typography>
                </Box>

                <DatePicker
                  label="Filter by Date"
                  value={dateFilter}
                  onChange={(newDate) => setDateFilter(newDate)}
                  renderInput={(params) => (
                    <TextField {...params} size="small" sx={{ minWidth: 200 }} />
                  )}
                />

                <FormControl size="small" sx={{ minWidth: 150 }}>
                  <InputLabel>Status</InputLabel>
                  <Select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    label="Status"
                  >
                    <MenuItem value="ALL">All Status</MenuItem>
                    {attendanceHelpers.getStatusOptions().map((option) => (
                      <MenuItem key={option.value} value={option.value}>
                        {option.label}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>

                <Button
                  startIcon={<TodayIcon />}
                  onClick={handleTodayClick}
                  variant="outlined"
                  size="small"
                >
                  Today
                </Button>

                {(dateFilter || statusFilter !== 'ALL') && (
                  <Button
                    onClick={handleClearFilter}
                    variant="text"
                    size="small"
                    color="inherit"
                  >
                    Clear All
                  </Button>
                )}
              </Box>

              {/* Active Filters Display */}
              {getActiveFiltersCount() > 0 && (
                <Box sx={{ mt: 1, display: 'flex', gap: 1, alignItems: 'center' }}>
                  <Typography variant="caption" color="textSecondary">
                    Active filters:
                  </Typography>
                  {dateFilter && (
                    <Chip
                      label={`Date: ${dateFilter.toLocaleDateString()}`}
                      size="small"
                      variant="outlined"
                    />
                  )}
                  {statusFilter !== 'ALL' && (
                    <Chip
                      label={`Status: ${statusFilter.replace('_', ' ')}`}
                      size="small"
                      variant="outlined"
                      color={attendanceHelpers.getAttendanceStatusColor(statusFilter)}
                    />
                  )}
                </Box>
              )}
            </Grid>

            {/* Actions */}
            <Grid item xs={12} md={4} sx={{ textAlign: { md: 'right' } }}>
              <Button
                variant="outlined"
                startIcon={<RefreshIcon />}
                onClick={handleRefresh}
                sx={{ mr: 2 }}
              >
                Refresh
              </Button>
              <Button
                variant="contained"
                startIcon={<AddIcon />}
                onClick={handleAddAttendance}
                size="large"
              >
                Add Record
              </Button>
            </Grid>
          </Grid>
        </Paper>

        {/* Attendance List */}
        <AttendanceList
          onEdit={handleEditAttendance}
          onView={handleViewAttendance}
          refresh={refresh}
          dateFilter={dateFilter ? dateFilter.toISOString().split('T')[0] : null}
          statusFilter={statusFilter}
        />

        {/* Attendance Form Dialog */}
        <AttendanceForm
          open={formOpen}
          onClose={() => setFormOpen(false)}
          attendance={selectedAttendance}
          onSave={handleSaveAttendance}
        />

        {/* Attendance View Dialog */}
        <Dialog
          open={viewDialogOpen}
          onClose={() => setViewDialogOpen(false)}
          maxWidth="md"
          fullWidth
          PaperProps={{ sx: { borderRadius: 2 } }}
        >
          <Box sx={{ p: 3 }}>
            {selectedAttendance && <AttendanceCard attendance={selectedAttendance} />}
            <Box sx={{ mt: 3, textAlign: 'center' }}>
              <Button
                onClick={() => setViewDialogOpen(false)}
                variant="outlined"
                size="large"
              >
                Close
              </Button>
            </Box>
          </Box>
        </Dialog>
      </Container>
    </LocalizationProvider>
  );
};

export default AttendancePage;
