package com.example.PayrollSystem.EmployeePayroll.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "dashboard_stats")
public class DashboardStats {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "stat_date", nullable = false)
    private LocalDateTime statDate;

    @Column(name = "total_employees")
    private Long totalEmployees;

    @Column(name = "total_payrolls")
    private Long totalPayrolls;

    @Column(name = "total_attendance_records")
    private Long totalAttendanceRecords;

    @Column(name = "monthly_payroll_amount")
    private Double monthlyPayrollAmount;

    @Column(name = "active_employees")
    private Long activeEmployees;

    @Column(name = "department_count")
    private Long departmentCount;

    @Column(name = "pending_payrolls")
    private Long pendingPayrolls;

    @Column(name = "paid_payrolls")
    private Long paidPayrolls;

    @Column(name = "average_salary")
    private Double averageSalary;

    @Column(name = "created_at")
    private LocalDateTime createdAt;

    // Constructors
    public DashboardStats() {
        this.createdAt = LocalDateTime.now();
        this.statDate = LocalDateTime.now();
    }

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public LocalDateTime getStatDate() { return statDate; }
    public void setStatDate(LocalDateTime statDate) { this.statDate = statDate; }
    public Long getTotalEmployees() { return totalEmployees; }
    public void setTotalEmployees(Long totalEmployees) { this.totalEmployees = totalEmployees; }
    public Long getTotalPayrolls() { return totalPayrolls; }
    public void setTotalPayrolls(Long totalPayrolls) { this.totalPayrolls = totalPayrolls; }
    public Long getTotalAttendanceRecords() { return totalAttendanceRecords; }
    public void setTotalAttendanceRecords(Long totalAttendanceRecords) { this.totalAttendanceRecords = totalAttendanceRecords; }
    public Double getMonthlyPayrollAmount() { return monthlyPayrollAmount; }
    public void setMonthlyPayrollAmount(Double monthlyPayrollAmount) { this.monthlyPayrollAmount = monthlyPayrollAmount; }
    public Long getActiveEmployees() { return activeEmployees; }
    public void setActiveEmployees(Long activeEmployees) { this.activeEmployees = activeEmployees; }
    public Long getDepartmentCount() { return departmentCount; }
    public void setDepartmentCount(Long departmentCount) { this.departmentCount = departmentCount; }
    public Long getPendingPayrolls() { return pendingPayrolls; }
    public void setPendingPayrolls(Long pendingPayrolls) { this.pendingPayrolls = pendingPayrolls; }
    public Long getPaidPayrolls() { return paidPayrolls; }
    public void setPaidPayrolls(Long paidPayrolls) { this.paidPayrolls = paidPayrolls; }
    public Double getAverageSalary() { return averageSalary; }
    public void setAverageSalary(Double averageSalary) { this.averageSalary = averageSalary; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}
