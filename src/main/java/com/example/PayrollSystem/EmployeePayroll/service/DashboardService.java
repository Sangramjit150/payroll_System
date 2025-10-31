package com.example.PayrollSystem.EmployeePayroll.service;

import com.example.PayrollSystem.EmployeePayroll.model.DashboardStats;
import com.example.PayrollSystem.EmployeePayroll.model.Employee;
import com.example.PayrollSystem.EmployeePayroll.model.Payroll;
import com.example.PayrollSystem.EmployeePayroll.model.Attendance;
import com.example.PayrollSystem.EmployeePayroll.repository.DashboardStatsRepository;
import com.example.PayrollSystem.EmployeePayroll.repository.EmployeeRepository;
import com.example.PayrollSystem.EmployeePayroll.repository.PayrollRepository;
import com.example.PayrollSystem.EmployeePayroll.repository.AttendanceRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.time.LocalDate;
import java.util.List;
import java.util.Map;
import java.util.HashMap;
import java.util.stream.Collectors;

@Service
public class DashboardService {

    @Autowired
    private DashboardStatsRepository dashboardStatsRepository;

    @Autowired
    private EmployeeRepository employeeRepository;

    @Autowired
    private PayrollRepository payrollRepository;

    @Autowired
    private AttendanceRepository attendanceRepository;

    // Generate real-time dashboard data
    public Map<String, Object> getRealTimeDashboard() {
        Map<String, Object> dashboard = new HashMap<>();

        // Employee Statistics
        List<Employee> allEmployees = employeeRepository.findAll();
        dashboard.put("totalEmployees", allEmployees.size());
        dashboard.put("departmentCount", getDepartmentCount(allEmployees));
        dashboard.put("averageSalary", calculateAverageSalary(allEmployees));

        // Payroll Statistics
        List<Payroll> allPayrolls = payrollRepository.findAll();
        dashboard.put("totalPayrolls", allPayrolls.size());
        dashboard.put("pendingPayrolls", countPayrollsByStatus(allPayrolls, "PENDING"));
        dashboard.put("paidPayrolls", countPayrollsByStatus(allPayrolls, "PAID"));
        dashboard.put("totalPayrollAmount", calculateTotalPayrollAmount(allPayrolls));

        // Attendance Statistics
        List<Attendance> recentAttendances = attendanceRepository.findAll();
        dashboard.put("totalAttendanceRecords", recentAttendances.size());
        dashboard.put("todayAttendance", getTodayAttendanceCount());

        // Recent Activities
        dashboard.put("recentEmployees", getRecentEmployees(allEmployees));
        dashboard.put("recentPayrolls", getRecentPayrolls(allPayrolls));

        // Department-wise employee count
        dashboard.put("departmentWiseEmployees", getDepartmentWiseEmployeeCount(allEmployees));

        // Monthly payroll trend (last 6 months)
        dashboard.put("payrollTrend", getPayrollTrend());

        return dashboard;
    }

    // Quick stats for dashboard cards
    public Map<String, Object> getQuickStats() {
        Map<String, Object> quickStats = new HashMap<>();

        List<Employee> employees = employeeRepository.findAll();
        List<Payroll> payrolls = payrollRepository.findAll();

        quickStats.put("totalEmployees", employees.size());
        quickStats.put("totalPayrolls", payrolls.size());
        quickStats.put("totalAttendances", attendanceRepository.count());
        quickStats.put("pendingPayrolls", countPayrollsByStatus(payrolls, "PENDING"));
        quickStats.put("paidPayrolls", countPayrollsByStatus(payrolls, "PAID"));
        quickStats.put("averageSalary", calculateAverageSalary(employees));
        quickStats.put("totalPayrollAmount", calculateTotalPayrollAmount(payrolls));
        quickStats.put("departmentCount", getDepartmentCount(employees));

        return quickStats;
    }

    // Department analytics
    public Map<String, Object> getDepartmentAnalytics() {
        Map<String, Object> analytics = new HashMap<>();

        List<Employee> employees = employeeRepository.findAll();
        Map<String, Long> deptEmployeeCount = employees.stream()
                .collect(Collectors.groupingBy(
                        e -> e.getDepartment().toString(),
                        Collectors.counting()
                ));

        Map<String, Double> deptAvgSalary = employees.stream()
                .collect(Collectors.groupingBy(
                        e -> e.getDepartment().toString(),
                        Collectors.averagingDouble(Employee::getBaseSalary)
                ));

        analytics.put("departmentEmployeeCount", deptEmployeeCount);
        analytics.put("departmentAverageSalary", deptAvgSalary);
        analytics.put("totalDepartments", deptEmployeeCount.size());

        return analytics;
    }

    // Payroll analytics
    public Map<String, Object> getPayrollAnalytics() {
        Map<String, Object> analytics = new HashMap<>();

        List<Payroll> payrolls = payrollRepository.findAll();

        // Status distribution
        Map<String, Long> statusDistribution = payrolls.stream()
                .collect(Collectors.groupingBy(
                        p -> p.getStatus().toString(),
                        Collectors.counting()
                ));

        // Monthly totals
        Map<String, Double> monthlyTotals = payrolls.stream()
                .collect(Collectors.groupingBy(
                        Payroll::getPayPeriod,
                        Collectors.summingDouble(Payroll::getNetSalary)
                ));

        analytics.put("payrollStatusDistribution", statusDistribution);
        analytics.put("monthlyPayrollTotals", monthlyTotals);
        analytics.put("totalProcessedAmount", payrolls.stream().mapToDouble(Payroll::getNetSalary).sum());

        return analytics;
    }

    // Generate and save dashboard stats (can be scheduled)
    public DashboardStats generateDashboardStats() {
        DashboardStats stats = new DashboardStats();

        List<Employee> employees = employeeRepository.findAll();
        List<Payroll> payrolls = payrollRepository.findAll();

        stats.setTotalEmployees((long) employees.size());
        stats.setTotalPayrolls((long) payrolls.size());
        stats.setTotalAttendanceRecords(attendanceRepository.count());
        stats.setMonthlyPayrollAmount(calculateCurrentMonthPayroll(payrolls));
        stats.setActiveEmployees((long) employees.size()); // Assuming all are active
        stats.setDepartmentCount(getDepartmentCount(employees));
        stats.setPendingPayrolls(countPayrollsByStatus(payrolls, "PENDING"));
        stats.setPaidPayrolls(countPayrollsByStatus(payrolls, "PAID"));
        stats.setAverageSalary(calculateAverageSalary(employees));

        return dashboardStatsRepository.save(stats);
    }

    // Get historical stats
    public List<DashboardStats> getHistoricalStats(int days) {
        LocalDateTime startDate = LocalDateTime.now().minusDays(days);
        return dashboardStatsRepository.findRecentStats(startDate);
    }

    // Helper methods
    private Long getDepartmentCount(List<Employee> employees) {
        return employees.stream()
                .map(Employee::getDepartment)
                .distinct()
                .count();
    }

    private Double calculateAverageSalary(List<Employee> employees) {
        return employees.stream()
                .mapToDouble(Employee::getBaseSalary)
                .average()
                .orElse(0.0);
    }

    private Long countPayrollsByStatus(List<Payroll> payrolls, String status) {
        return payrolls.stream()
                .filter(p -> p.getStatus().toString().equals(status))
                .count();
    }

    private Double calculateTotalPayrollAmount(List<Payroll> payrolls) {
        return payrolls.stream()
                .mapToDouble(Payroll::getNetSalary)
                .sum();
    }

    private Double calculateCurrentMonthPayroll(List<Payroll> payrolls) {
        String currentMonth = LocalDate.now().getYear() + "-" +
                String.format("%02d", LocalDate.now().getMonthValue());

        return payrolls.stream()
                .filter(p -> p.getPayPeriod().equals(currentMonth))
                .mapToDouble(Payroll::getNetSalary)
                .sum();
    }

    private Long getTodayAttendanceCount() {
        return attendanceRepository.findByAttendanceDate(LocalDate.now()).stream().count();
    }

    private List<Map<String, Object>> getRecentEmployees(List<Employee> employees) {
        return employees.stream()
                .sorted((e1, e2) -> e2.getHireDate().compareTo(e1.getHireDate()))
                .limit(5)
                .map(emp -> {
                    Map<String, Object> empMap = new HashMap<>();
                    empMap.put("id", emp.getId());
                    empMap.put("name", emp.getFirstName() + " " + emp.getLastName());
                    empMap.put("department", emp.getDepartment());
                    empMap.put("position", emp.getPosition());
                    empMap.put("hireDate", emp.getHireDate());
                    return empMap;
                })
                .collect(Collectors.toList());
    }

    private List<Map<String, Object>> getRecentPayrolls(List<Payroll> payrolls) {
        return payrolls.stream()
                .sorted((p1, p2) -> p2.getPayDate().compareTo(p1.getPayDate()))
                .limit(5)
                .map(payroll -> {
                    Map<String, Object> payrollMap = new HashMap<>();
                    payrollMap.put("id", payroll.getId());
                    payrollMap.put("employeeName", payroll.getEmployee().getFirstName() + " " + payroll.getEmployee().getLastName());
                    payrollMap.put("payPeriod", payroll.getPayPeriod());
                    payrollMap.put("netSalary", payroll.getNetSalary());
                    payrollMap.put("status", payroll.getStatus());
                    return payrollMap;
                })
                .collect(Collectors.toList());
    }

    private Map<String, Long> getDepartmentWiseEmployeeCount(List<Employee> employees) {
        return employees.stream()
                .collect(Collectors.groupingBy(
                        e -> e.getDepartment().toString(),
                        Collectors.counting()
                ));
    }

    private Map<String, Double> getPayrollTrend() {
        // Simplified - in real scenario, you'd query last 6 months data
        Map<String, Double> trend = new HashMap<>();
        List<Payroll> payrolls = payrollRepository.findAll();

        payrolls.forEach(payroll -> {
            trend.merge(payroll.getPayPeriod(), payroll.getNetSalary(), Double::sum);
        });

        return trend;
    }

    // Scheduled task to update dashboard stats daily at midnight
    @Scheduled(cron = "0 0 0 * * ?")
    public void scheduledStatsUpdate() {
        generateDashboardStats();
        System.out.println("Dashboard stats updated at: " + LocalDateTime.now());
    }
}