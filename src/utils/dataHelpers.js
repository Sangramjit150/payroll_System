// Update the dataHelpers.js file - COMPLETELY REWRITTEN getEmployeeName method
export const dataHelpers = {
  // Extract employee name from various data structures - FIXED VERSION
  getEmployeeName: (data) => {
    if (!data) {
      console.log('getEmployeeName: No data provided');
      return 'Unknown Employee';
    }

    console.log('getEmployeeName - Full data structure:', data); // Debug log

    // Case 1: Direct employee object with firstName/lastName
    if (data.employee && data.employee.firstName && data.employee.lastName) {
      const name = `${data.employee.firstName} ${data.employee.lastName}`;
      console.log('getEmployeeName: Case 1 - Employee object with names:', name);
      return name;
    }

    // Case 2: Employee name directly in the object
    if (data.employeeName) {
      console.log('getEmployeeName: Case 2 - Direct employeeName:', data.employeeName);
      return data.employeeName;
    }

    // Case 3: Employee as a string
    if (data.employee && typeof data.employee === 'string') {
      console.log('getEmployeeName: Case 3 - Employee as string:', data.employee);
      return data.employee;
    }

    // Case 4: First and last name directly in the object
    if (data.firstName && data.lastName) {
      const name = `${data.firstName} ${data.lastName}`;
      console.log('getEmployeeName: Case 4 - Direct firstName/lastName:', name);
      return name;
    }

    // Case 5: Employee object might be nested differently
    if (data.employee && data.employee.name) {
      console.log('getEmployeeName: Case 5 - Employee with name property:', data.employee.name);
      return data.employee.name;
    }

    // Case 6: Check for any string properties that might contain the name
    const stringProperties = Object.values(data).filter(value => typeof value === 'string');
    const possibleName = stringProperties.find(val =>
      val.includes(' ') && val.length > 3 // Basic name heuristic
    );
    if (possibleName) {
      console.log('getEmployeeName: Case 6 - Found possible name in string properties:', possibleName);
      return possibleName;
    }

    // Case 7: Log all available properties for debugging
    console.log('getEmployeeName: Case 7 - No name found. Available properties:', Object.keys(data));
    if (data.employee) {
      console.log('getEmployeeName: Employee object structure:', data.employee);
      console.log('getEmployeeName: Employee object keys:', Object.keys(data.employee));
    }

    return 'Unknown Employee';
  },

  // Extract employee department - FIXED VERSION
  getEmployeeDepartment: (data) => {
    if (!data) {
      console.log('getEmployeeDepartment: No data provided');
      return 'N/A';
    }

    // Case 1: Department in employee object
    if (data.employee && data.employee.department) {
      const dept = data.employee.department.replace('_', ' ');
      console.log('getEmployeeDepartment: Case 1 - From employee object:', dept);
      return dept;
    }

    // Case 2: Department directly in the object
    if (data.department) {
      const dept = data.department.replace('_', ' ');
      console.log('getEmployeeDepartment: Case 2 - Direct department:', dept);
      return dept;
    }

    // Case 3: Check employee object for any department-like property
    if (data.employee) {
      const employee = data.employee;
      const deptKeys = Object.keys(employee).filter(key =>
        key.toLowerCase().includes('dept') || key.toLowerCase().includes('department')
      );
      if (deptKeys.length > 0) {
        const dept = employee[deptKeys[0]];
        console.log('getEmployeeDepartment: Case 3 - Found department in employee:', dept);
        return typeof dept === 'string' ? dept.replace('_', ' ') : String(dept);
      }
    }

    console.log('getEmployeeDepartment: No department found. Available keys:', Object.keys(data));
    return 'N/A';
  },

  // ... rest of the existing methods remain the same
  formatCurrency: (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount || 0);
  },

  getPayrollStatusColor: (status) => {
    switch (status) {
      case 'PAID': return 'success';
      case 'PENDING': return 'warning';
      case 'PROCESSED': return 'info';
      case 'FAILED': return 'error';
      default: return 'default';
    }
  },

  getPayrollStatusIcon: (status) => {
    switch (status) {
      case 'PAID': return 'check_circle';
      case 'PENDING': return 'pending';
      case 'PROCESSED': return 'payment';
      case 'FAILED': return 'error';
      default: return 'pending';
    }
  },
};
