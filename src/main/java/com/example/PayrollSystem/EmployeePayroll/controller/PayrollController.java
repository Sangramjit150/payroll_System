package com.example.PayrollSystem.EmployeePayroll.controller;

import com.example.PayrollSystem.EmployeePayroll.model.Payroll;
import com.example.PayrollSystem.EmployeePayroll.service.PayrollService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/payroll")
@CrossOrigin(origins = "http://localhost:3000")
public class PayrollController {

    @Autowired
    private PayrollService payrollService;

    // POST generate payroll for employee - changed to String
    @PostMapping("/generate/{employeeId}")
    public ResponseEntity<?> generatePayroll(
            @PathVariable Long employeeId,
            @RequestParam String payPeriod) { // Changed from YearMonth to String
        try {
            Payroll payroll = payrollService.generatePayroll(employeeId, payPeriod);
            return ResponseEntity.ok("Payroll generated successfully for employee: " + employeeId);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        } catch (Exception e) {
            return ResponseEntity.internalServerError().body("Error generating payroll: " + e.getMessage());
        }
    }

    // GET payroll history for employee
    @GetMapping("/employee/{employeeId}")
    public ResponseEntity<?> getEmployeePayrollHistory(@PathVariable Long employeeId) {
        try {
            List<Payroll> payrollHistory = payrollService.getEmployeePayrollHistory(employeeId);
            return ResponseEntity.ok(payrollHistory);
        } catch (Exception e) {
            return ResponseEntity.internalServerError().body("Error fetching payroll history: " + e.getMessage());
        }
    }

    // GET payroll by period - changed to String
    @GetMapping("/period/{payPeriod}")
    public ResponseEntity<?> getPayrollByPeriod(@PathVariable String payPeriod) {
        try {
            List<Payroll> payrolls = payrollService.getPayrollByPeriod(payPeriod);
            return ResponseEntity.ok(payrolls);
        } catch (Exception e) {
            return ResponseEntity.internalServerError().body("Error fetching payroll for period: " + e.getMessage());
        }
    }

    // PUT update payroll status
    @PutMapping("/{payrollId}/status")
    public ResponseEntity<?> updatePayrollStatus(
            @PathVariable Long payrollId,
            @RequestParam String status) {
        try {
            Payroll payroll = payrollService.updatePayrollStatus(payrollId, status);
            return ResponseEntity.ok("Payroll status updated to: " + status);
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        } catch (Exception e) {
            return ResponseEntity.internalServerError().body("Error updating payroll status: " + e.getMessage());
        }
    }

    // GET all payrolls
    @GetMapping
    public ResponseEntity<?> getAllPayrolls() {
        try {
            List<Payroll> payrolls = payrollService.getAllPayrolls();
            return ResponseEntity.ok(payrolls);
        } catch (Exception e) {
            return ResponseEntity.internalServerError().body("Error fetching all payrolls: " + e.getMessage());
        }
    }

    // GET payroll by status
    @GetMapping("/status/{status}")
    public ResponseEntity<?> getPayrollByStatus(@PathVariable String status) {
        try {
            List<Payroll> payrolls = payrollService.getPayrollByStatus(status);
            return ResponseEntity.ok(payrolls);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error fetching payroll by status: " + e.getMessage());
        }
    }

    // GET total payroll cost for period - changed to String
    @GetMapping("/cost/{payPeriod}")
    public ResponseEntity<?> getTotalPayrollCost(@PathVariable String payPeriod) {
        try {
            Double totalCost = payrollService.getTotalPayrollCostForPeriod(payPeriod);
            return ResponseEntity.ok("Total payroll cost for " + payPeriod + ": " + totalCost);
        } catch (Exception e) {
            return ResponseEntity.internalServerError().body("Error calculating total cost: " + e.getMessage());
        }
    }

    // GET payroll summary for period - changed to String
    @GetMapping("/report/summary")
    public ResponseEntity<?> getPayrollSummary(@RequestParam String payPeriod) {
        try {
            Object summary = payrollService.getPayrollSummary(payPeriod);
            return ResponseEntity.ok(summary);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        } catch (Exception e) {
            return ResponseEntity.internalServerError().body("Error generating payroll summary: " + e.getMessage());
        }
    }
}