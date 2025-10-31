// PayrollCalculationService.java
package com.example.PayrollSystem.EmployeePayroll.service;

import com.example.PayrollSystem.EmployeePayroll.model.Attendance;
import com.example.PayrollSystem.EmployeePayroll.model.Employee;
import com.example.PayrollSystem.EmployeePayroll.model.Payroll;
import org.springframework.stereotype.Service;

import java.time.YearMonth;
import java.util.List;

@Service
public class PayrollCalculationService {

    private static final double OVERTIME_RATE = 1.5;
    private static final int STANDARD_WORKING_HOURS = 8;
    private static final int STANDARD_WORKING_DAYS = 22;

    public Payroll calculatePayroll(Employee employee, String payPeriod, List<Attendance> attendances) {
        Payroll payroll = new Payroll();
        payroll.setEmployee(employee);
        payroll.setPayPeriod(payPeriod);
        payroll.setBasicSalary(employee.getBaseSalary());

        // Calculate overtime
        double totalOvertimeHours = attendances.stream()
                .mapToDouble(Attendance::getOvertimeHours)
                .sum();
        double overtimePay = totalOvertimeHours * (employee.getBaseSalary() / (STANDARD_WORKING_DAYS * STANDARD_WORKING_HOURS)) * OVERTIME_RATE;

        payroll.setOvertimeHours(totalOvertimeHours);
        payroll.setOvertimePay(overtimePay);

        // Calculate tax (simplified tax calculation)
        double taxAmount = calculateTax(employee.getBaseSalary() + overtimePay);
        payroll.setTaxAmount(taxAmount);

        // Calculate deductions (simplified)
        double deductions = calculateDeductions(employee.getBaseSalary());
        payroll.setDeductions(deductions);

        // Calculate net salary
        payroll.calculateNetSalary();
        payroll.setStatus(com.example.PayrollSystem.EmployeePayroll.model.PayrollStatus.PROCESSED);

        return payroll;
    }

    private double calculateTax(double grossSalary) {
        // Simplified tax calculation - in real scenario, use proper tax brackets
        if (grossSalary <= 50000) {
            return grossSalary * 0.15;
        } else if (grossSalary <= 100000) {
            return grossSalary * 0.25;
        } else {
            return grossSalary * 0.35;
        }
    }

    private double calculateDeductions(double baseSalary) {
        // Simplified deductions - in real scenario, include insurance, retirement, etc.
        return baseSalary * 0.10; // 10% for various deductions
    }
}
