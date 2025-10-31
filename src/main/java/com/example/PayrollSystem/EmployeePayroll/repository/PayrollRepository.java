package com.example.PayrollSystem.EmployeePayroll.repository;

import com.example.PayrollSystem.EmployeePayroll.model.Payroll;
import com.example.PayrollSystem.EmployeePayroll.model.PayrollStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface PayrollRepository extends JpaRepository<Payroll, Long> {

    // Find payroll by employee ID
    List<Payroll> findByEmployeeId(Long employeeId);

    // Change from YearMonth to String
    List<Payroll> findByPayPeriod(String payPeriod);

    // Find payroll by status
    List<Payroll> findByStatus(PayrollStatus status);

    // Change from YearMonth to String
    @Query("SELECT p FROM Payroll p WHERE p.employee.id = :employeeId AND p.payPeriod = :payPeriod")
    Optional<Payroll> findByEmployeeIdAndPayPeriod(@Param("employeeId") Long employeeId,
                                                   @Param("payPeriod") String payPeriod);

    // Change from YearMonth to String
    @Query("SELECT COALESCE(SUM(p.netSalary), 0) FROM Payroll p WHERE p.payPeriod = :payPeriod AND p.status = 'PAID'")
    Double getTotalPayrollCostForPeriod(@Param("payPeriod") String payPeriod);
}