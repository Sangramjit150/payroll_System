package com.example.PayrollSystem.EmployeePayroll.controller;

import com.example.PayrollSystem.EmployeePayroll.model.DashboardStats;
import com.example.PayrollSystem.EmployeePayroll.service.DashboardService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/dashboard")
@CrossOrigin(origins = "http://localhost:3000")
public class DashboardController {

    @Autowired
    private DashboardService dashboardService;

    // GET main dashboard data
    @GetMapping
    public ResponseEntity<?> getDashboard() {
        try {
            Map<String, Object> dashboardData = dashboardService.getRealTimeDashboard();
            return ResponseEntity.ok(dashboardData);
        } catch (Exception e) {
            return ResponseEntity.internalServerError()
                    .body("Error generating dashboard data: " + e.getMessage());
        }
    }

    // GET quick stats for dashboard cards
    @GetMapping("/quick-stats")
    public ResponseEntity<?> getQuickStats() {
        try {
            Map<String, Object> quickStats = dashboardService.getQuickStats();
            return ResponseEntity.ok(quickStats);
        } catch (Exception e) {
            return ResponseEntity.internalServerError()
                    .body("Error generating quick stats: " + e.getMessage());
        }
    }

    // GET department analytics
    @GetMapping("/analytics/departments")
    public ResponseEntity<?> getDepartmentAnalytics() {
        try {
            Map<String, Object> analytics = dashboardService.getDepartmentAnalytics();
            return ResponseEntity.ok(analytics);
        } catch (Exception e) {
            return ResponseEntity.internalServerError()
                    .body("Error generating department analytics: " + e.getMessage());
        }
    }

    // GET payroll analytics
    @GetMapping("/analytics/payroll")
    public ResponseEntity<?> getPayrollAnalytics() {
        try {
            Map<String, Object> analytics = dashboardService.getPayrollAnalytics();
            return ResponseEntity.ok(analytics);
        } catch (Exception e) {
            return ResponseEntity.internalServerError()
                    .body("Error generating payroll analytics: " + e.getMessage());
        }
    }

    // POST generate and save dashboard stats
    @PostMapping("/generate-stats")
    public ResponseEntity<?> generateDashboardStats() {
        try {
            DashboardStats stats = dashboardService.generateDashboardStats();
            return ResponseEntity.ok(stats);
        } catch (Exception e) {
            return ResponseEntity.internalServerError()
                    .body("Error generating dashboard stats: " + e.getMessage());
        }
    }

    // GET historical dashboard stats
    @GetMapping("/historical-stats")
    public ResponseEntity<?> getHistoricalStats(@RequestParam(defaultValue = "30") int days) {
        try {
            List<DashboardStats> historicalStats = dashboardService.getHistoricalStats(days);
            return ResponseEntity.ok(historicalStats);
        } catch (Exception e) {
            return ResponseEntity.internalServerError()
                    .body("Error fetching historical stats: " + e.getMessage());
        }
    }

    // GET latest dashboard stats
    @GetMapping("/latest-stats")
    public ResponseEntity<?> getLatestStats() {
        try {
            DashboardStats stats = dashboardService.generateDashboardStats();
            return ResponseEntity.ok(stats);
        } catch (Exception e) {
            return ResponseEntity.internalServerError()
                    .body("Error fetching latest stats: " + e.getMessage());
        }
    }
}