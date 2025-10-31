// src/utils/attendanceHelpers.js
import { dataHelpers } from './dataHelpers';

export const attendanceHelpers = {
  // Get attendance status color
  getAttendanceStatusColor: (status) => {
    switch (status) {
      case 'PRESENT': return 'success';
      case 'ABSENT': return 'error';
      case 'LATE': return 'warning';
      case 'HALF_DAY': return 'info';
      case 'HOLIDAY': return 'secondary';
      default: return 'default';
    }
  },

  // Get attendance status icon
  getAttendanceStatusIcon: (status) => {
    switch (status) {
      case 'PRESENT': return 'check_circle';
      case 'ABSENT': return 'cancel';
      case 'LATE': return 'watch_later';
      case 'HALF_DAY': return 'access_time';
      case 'HOLIDAY': return 'beach_access';
      default: return 'schedule';
    }
  },

  // Format time for display
  formatTime: (time) => {
    if (!time) return '--:--';
    return new Date(`2000-01-01T${time}`).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    });
  },

  // Calculate hours worked
  calculateHoursWorked: (checkIn, checkOut, hoursWorked) => {
    if (hoursWorked) return `${hoursWorked}h`;
    if (!checkIn || !checkOut) return '--';

    const start = new Date(`2000-01-01T${checkIn}`);
    const end = new Date(`2000-01-01T${checkOut}`);
    const diff = (end - start) / (1000 * 60 * 60); // Convert to hours
    return `${diff.toFixed(1)}h`;
  },

  // Validate time inputs
  validateTimes: (checkIn, checkOut) => {
    if (!checkIn || !checkOut) return true; // Allow empty times
    const start = new Date(`2000-01-01T${checkIn}`);
    const end = new Date(`2000-01-01T${checkOut}`);
    return start <= end;
  },

  // Generate status options
  getStatusOptions: () => [
    { value: 'PRESENT', label: 'Present' },
    { value: 'ABSENT', label: 'Absent' },
    { value: 'LATE', label: 'Late' },
    { value: 'HALF_DAY', label: 'Half Day' },
    { value: 'HOLIDAY', label: 'Holiday' },
  ],
};
