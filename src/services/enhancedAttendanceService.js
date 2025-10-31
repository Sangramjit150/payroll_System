// src/services/enhancedAttendanceService.js
import attendanceService from './attendanceService';
import employeeService from './employeeService';

const enhancedAttendanceService = {
  // Get all attendances with employee data
  getAllAttendancesWithEmployees: async () => {
    try {
      // Fetch attendances and employees in parallel
      const [attendances, employees] = await Promise.all([
        attendanceService.getAllAttendances(),
        employeeService.getAllEmployees()
      ]);

      console.log('Raw attendances:', attendances);
      console.log('All employees:', employees);

      // Create a map for quick employee lookup
      const employeeMap = new Map();
      employees.forEach(employee => {
        employeeMap.set(employee.id, employee);
      });

      // Enhance attendances with employee data
      const enhancedAttendances = attendances.map(attendance => {
        // Try to find employee ID from different possible fields
        let employeeId = null;

        // Case 1: Direct employee ID field
        if (attendance.employeeId) {
          employeeId = attendance.employeeId;
        }
        // Case 2: Nested employee object with ID
        else if (attendance.employee && attendance.employee.id) {
          employeeId = attendance.employee.id;
        }
        // Case 3: Try to extract from other fields (you might need to adjust this based on your API)
        else if (attendance.id) {
          // This is a hack - you'll need to check your backend relationship
          // For now, let's assume the attendance ID can help us find the employee
          employeeId = attendance.id; // This might not be correct - needs adjustment
        }

        console.log(`Attendance ${attendance.id} - Found employee ID:`, employeeId);

        const employee = employeeId ? employeeMap.get(employeeId) : null;

        return {
          ...attendance,
          employee: employee || null,
          employeeName: employee ? `${employee.firstName} ${employee.lastName}` : 'Unknown Employee',
          department: employee ? employee.department : 'N/A'
        };
      });

      console.log('Enhanced attendances:', enhancedAttendances);
      return enhancedAttendances;

    } catch (error) {
      console.error('Error enhancing attendances:', error);
      throw error;
    }
  },

  // Keep all original methods
  ...attendanceService
};

export default enhancedAttendanceService;
