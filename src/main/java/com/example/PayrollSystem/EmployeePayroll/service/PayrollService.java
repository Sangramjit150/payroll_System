// PayrollService.java
package com.example.PayrollSystem.EmployeePayroll.service;

import com.example.PayrollSystem.EmployeePayroll.dto.PayrollDTO;
import com.example.PayrollSystem.EmployeePayroll.model.*;
import com.example.PayrollSystem.EmployeePayroll.repository.PayrollRepository;
import com.example.PayrollSystem.EmployeePayroll.repository.EmployeeRepository;
import com.example.PayrollSystem.EmployeePayroll.repository.AttendanceRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.YearMonth;
import java.util.List;
import java.util.Optional;
import java.util.HashMap;
import java.util.Map;
import java.util.ArrayList;
import java.util.stream.Collectors;

@Service
public class PayrollService {

    @Autowired
    private PayrollRepository payrollRepository;

    @Autowired
    private EmployeeRepository employeeRepository;

    @Autowired
    private AttendanceRepository attendanceRepository;

    @Autowired
    private PayrollCalculationService payrollCalculationService;

    // Change from YearMonth to String
    public Payroll generatePayroll(Long employeeId, String payPeriod) {
        Employee employee = employeeRepository.findById(employeeId)
                .orElseThrow(() -> new RuntimeException("Employee not found with id: " + employeeId));

        Optional<Payroll> existingPayroll = payrollRepository.findByEmployeeIdAndPayPeriod(employeeId, payPeriod);
        if (existingPayroll.isPresent()) {
            throw new RuntimeException("Payroll already exists for employee " + employeeId + " in period " + payPeriod);
        }

        // For now, let's create a simple payroll without complex calculations
        Payroll payroll = new Payroll();
        payroll.setEmployee(employee);
        payroll.setPayPeriod(payPeriod);
        payroll.setPayDate(java.time.LocalDate.now());
        payroll.setBasicSalary(employee.getBaseSalary());
        payroll.setNetSalary(employee.getBaseSalary());
        payroll.setStatus(PayrollStatus.PROCESSED);

        return payrollRepository.save(payroll);
    }

    public List<Payroll> getEmployeePayrollHistory(Long employeeId) {
        return payrollRepository.findByEmployeeId(employeeId);
    }

    // Change from YearMonth to String
    public List<Payroll> getPayrollByPeriod(String payPeriod) {
        return payrollRepository.findByPayPeriod(payPeriod);
    }

    public Payroll updatePayrollStatus(Long payrollId, String status) {
        Payroll payroll = payrollRepository.findById(payrollId)
                .orElseThrow(() -> new RuntimeException("Payroll not found with id: " + payrollId));

        payroll.setStatus(PayrollStatus.valueOf(status.toUpperCase()));
        return payrollRepository.save(payroll);
    }

    // Change from YearMonth to String
    public Object getPayrollSummary(String payPeriod) {
        List<Payroll> payrolls = payrollRepository.findByPayPeriod(payPeriod);
        double totalNetSalary = payrolls.stream()
                .mapToDouble(Payroll::getNetSalary)
                .sum();
        long processedCount = payrolls.stream()
                .filter(p -> p.getStatus() == PayrollStatus.PROCESSED || p.getStatus() == PayrollStatus.PAID)
                .count();

        return new PayrollSummary(payPeriod, payrolls.size(), processedCount, totalNetSalary);
    }

    // Change from YearMonth to String
    public Double getTotalPayrollCostForPeriod(String payPeriod) {
        return payrollRepository.getTotalPayrollCostForPeriod(payPeriod);
    }

    public List<Payroll> getPayrollByStatus(String status) {
        return payrollRepository.findByStatus(PayrollStatus.valueOf(status.toUpperCase()));
    }

    public List<Payroll> getAllPayrolls() {
        return payrollRepository.findAll();
    }

    // Inner class for summary response
    public static class PayrollSummary {
        public String payPeriod;
        public int totalEmployees;
        public long processedCount;
        public double totalAmount;

        public PayrollSummary(String payPeriod, int totalEmployees, long processedCount, double totalAmount) {
            this.payPeriod = payPeriod;
            this.totalEmployees = totalEmployees;
            this.processedCount = processedCount;
            this.totalAmount = totalAmount;
        }
    }
}