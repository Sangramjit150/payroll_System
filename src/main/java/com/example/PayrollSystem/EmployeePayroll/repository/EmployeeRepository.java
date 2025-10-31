package com.example.PayrollSystem.EmployeePayroll.repository;

import com.example.PayrollSystem.EmployeePayroll.model.Employee;
import com.example.PayrollSystem.EmployeePayroll.model.Department;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface EmployeeRepository extends JpaRepository<Employee, Long> {

    // Basic CRUD operations are inherited from JpaRepository

    // Find employee by email
    Optional<Employee> findByEmail(String email);

    // Find employees by department
    List<Employee> findByDepartment(Department department);

    // Check if employee exists by email
    boolean existsByEmail(String email);

    // Search employees by name (first or last name)
    @Query("SELECT e FROM Employee e WHERE LOWER(e.firstName) LIKE LOWER(CONCAT('%', :name, '%')) OR LOWER(e.lastName) LIKE LOWER(CONCAT('%', :name, '%'))")
    List<Employee> findByNameContainingIgnoreCase(@Param("name") String name);

    // Find employees without payroll for a specific period
    @Query("SELECT e FROM Employee e WHERE e.id NOT IN " +
            "(SELECT p.employee.id FROM Payroll p WHERE p.payPeriod = :payPeriod)")
    List<Employee> findEmployeesWithoutPayrollForPeriod(@Param("payPeriod") java.time.YearMonth payPeriod);

    // Department-wise salary summary
    @Query("SELECT e.department, COUNT(e), AVG(e.baseSalary), MIN(e.baseSalary), MAX(e.baseSalary), SUM(e.baseSalary) " +
            "FROM Employee e " +
            "GROUP BY e.department " +
            "ORDER BY AVG(e.baseSalary) DESC")
    List<Object[]> getDepartmentWiseSalarySummary();

    // REMOVE the problematic getEmployeeMasterReport method for now
    // We'll implement this logic in the service layer instead
}