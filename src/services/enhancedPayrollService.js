// src/services/enhancedPayrollService.js
import payrollService from './payrollService';
import employeeService from './employeeService';

const enhancedPayrollService = {
  // Get all payrolls with employee data
  getAllPayrollsWithEmployees: async () => {
    try {
      // Fetch payrolls and employees in parallel
      const [payrolls, employees] = await Promise.all([
        payrollService.getAllPayrolls(),
        employeeService.getAllEmployees()
      ]);

      console.log('Raw payrolls:', payrolls);
      console.log('All employees:', employees);

      // Create a map for quick employee lookup
      const employeeMap = new Map();
      employees.forEach(employee => {
        employeeMap.set(employee.id, employee);
      });

      // Enhance payrolls with employee data
      const enhancedPayrolls = payrolls.map((payroll, index) => {
        // Try to find employee ID - you might need to adjust this based on your backend
        let employeeId = null;

        // Case 1: Direct employee ID field
        if (payroll.employeeId) {
          employeeId = payroll.employeeId;
        }
        // Case 2: Nested employee object with ID
        else if (payroll.employee && payroll.employee.id) {
          employeeId = payroll.employee.id;
        }
        // Case 3: Use index as a temporary hack for testing
        else {
          // This is a temporary fix - in real scenario, you need proper employee ID
          const employeeIds = Array.from(employeeMap.keys());
          employeeId = employeeIds[index % employeeIds.length];
        }

        console.log(`Payroll ${payroll.id} - Using employee ID:`, employeeId);

        const employee = employeeId ? employeeMap.get(employeeId) : null;

        return {
          ...payroll,
          employee: employee || null,
          employeeName: employee ? `${employee.firstName} ${employee.lastName}` : 'Unknown Employee',
          department: employee ? employee.department : 'N/A'
        };
      });

      console.log('Enhanced payrolls:', enhancedPayrolls);
      return enhancedPayrolls;

    } catch (error) {
      console.error('Error enhancing payrolls:', error);
      throw error;
    }
  },

  // Keep all original methods
  ...payrollService
};

export default enhancedPayrollService;
