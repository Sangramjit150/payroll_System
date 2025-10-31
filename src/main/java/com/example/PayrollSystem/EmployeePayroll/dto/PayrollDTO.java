package com.example.PayrollSystem.EmployeePayroll.dto;

import java.time.LocalDate;

public class PayrollDTO {
    private Long id;
    private Long employeeId;
    private String employeeName;
    private String payPeriod;
    private LocalDate payDate;
    private Double basicSalary;
    private Double overtimeHours;
    private Double overtimePay;
    private Double bonus;
    private Double allowances;
    private Double deductions;
    private Double taxAmount;
    private Double netSalary;
    private String status;

    // Constructors
    public PayrollDTO() {}

    public PayrollDTO(Long id, Long employeeId, String employeeName, String payPeriod,
                      LocalDate payDate, Double basicSalary, Double overtimeHours,
                      Double overtimePay, Double bonus, Double allowances,
                      Double deductions, Double taxAmount, Double netSalary, String status) {
        this.id = id;
        this.employeeId = employeeId;
        this.employeeName = employeeName;
        this.payPeriod = payPeriod;
        this.payDate = payDate;
        this.basicSalary = basicSalary;
        this.overtimeHours = overtimeHours;
        this.overtimePay = overtimePay;
        this.bonus = bonus;
        this.allowances = allowances;
        this.deductions = deductions;
        this.taxAmount = taxAmount;
        this.netSalary = netSalary;
        this.status = status;
    }

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public Long getEmployeeId() { return employeeId; }
    public void setEmployeeId(Long employeeId) { this.employeeId = employeeId; }
    public String getEmployeeName() { return employeeName; }
    public void setEmployeeName(String employeeName) { this.employeeName = employeeName; }
    public String getPayPeriod() { return payPeriod; }
    public void setPayPeriod(String payPeriod) { this.payPeriod = payPeriod; }
    public LocalDate getPayDate() { return payDate; }
    public void setPayDate(LocalDate payDate) { this.payDate = payDate; }
    public Double getBasicSalary() { return basicSalary; }
    public void setBasicSalary(Double basicSalary) { this.basicSalary = basicSalary; }
    public Double getOvertimeHours() { return overtimeHours; }
    public void setOvertimeHours(Double overtimeHours) { this.overtimeHours = overtimeHours; }
    public Double getOvertimePay() { return overtimePay; }
    public void setOvertimePay(Double overtimePay) { this.overtimePay = overtimePay; }
    public Double getBonus() { return bonus; }
    public void setBonus(Double bonus) { this.bonus = bonus; }
    public Double getAllowances() { return allowances; }
    public void setAllowances(Double allowances) { this.allowances = allowances; }
    public Double getDeductions() { return deductions; }
    public void setDeductions(Double deductions) { this.deductions = deductions; }
    public Double getTaxAmount() { return taxAmount; }
    public void setTaxAmount(Double taxAmount) { this.taxAmount = taxAmount; }
    public Double getNetSalary() { return netSalary; }
    public void setNetSalary(Double netSalary) { this.netSalary = netSalary; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
}