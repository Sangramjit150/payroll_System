package com.example.PayrollSystem.EmployeePayroll.service;
import com.example.PayrollSystem.EmployeePayroll.model.Department;
import com.example.PayrollSystem.EmployeePayroll.model.Employee;
import com.example.PayrollSystem.EmployeePayroll.repository.EmployeeRepository;
import com.example.PayrollSystem.EmployeePayroll.repository.AttendanceRepository;
import com.example.PayrollSystem.EmployeePayroll.model.Attendance;
import com.example.PayrollSystem.EmployeePayroll.model.PayrollStatus;
import com.example.PayrollSystem.EmployeePayroll.model.AttendanceStatus;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.*;
import java.time.YearMonth;
import java.time.LocalDate;

@Service
public class AttendanceService {

    @Autowired
    private AttendanceRepository attendanceRepository;

    @Autowired
    private EmployeeRepository employeeRepository;

    // Basic CRUD operations
    public List<Attendance> getAllAttendances() {
        return attendanceRepository.findAll();
    }

    public Optional<Attendance> getAttendanceById(Long id) {
        return attendanceRepository.findById(id);
    }

    public Attendance createAttendance(Attendance attendance) {
        // Check if attendance already exists for this employee on this date
        Optional<Attendance> existing = attendanceRepository.findByEmployeeIdAndAttendanceDate(
                attendance.getEmployee().getId(), attendance.getAttendanceDate());
        if (existing.isPresent()) {
            throw new RuntimeException("Attendance already exists for employee on " + attendance.getAttendanceDate());
        }
        return attendanceRepository.save(attendance);
    }

    public Attendance updateAttendance(Long id, Attendance attendanceDetails) {
        Attendance attendance = attendanceRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Attendance not found with id: " + id));

        attendance.setCheckIn(attendanceDetails.getCheckIn());
        attendance.setCheckOut(attendanceDetails.getCheckOut());
        attendance.setHoursWorked(attendanceDetails.getHoursWorked());
        attendance.setOvertimeHours(attendanceDetails.getOvertimeHours());
        attendance.setStatus(attendanceDetails.getStatus());

        return attendanceRepository.save(attendance);
    }

    public void deleteAttendance(Long id) {
        Attendance attendance = attendanceRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Attendance not found with id: " + id));
        attendanceRepository.delete(attendance);
    }

    // Query methods
    public List<Attendance> getAttendanceByEmployeeId(Long employeeId) {
        return attendanceRepository.findByEmployeeId(employeeId);
    }

    public List<Attendance> getAttendanceByEmployeeAndDateRange(Long employeeId, LocalDate startDate, LocalDate endDate) {
        return attendanceRepository.findByEmployeeIdAndDateRange(employeeId, startDate, endDate);
    }

    public List<Attendance> getAttendanceByDate(LocalDate date) {
        return attendanceRepository.findByAttendanceDate(date);
    }

    public List<Attendance> getAttendanceByStatus(String status) {
        return attendanceRepository.findByStatus(AttendanceStatus.valueOf(status.toUpperCase()));
    }

    // NEW METHODS

//    public Map<String, Object> getMonthlyAttendanceSummary(LocalDate startDate, LocalDate endDate) {
//        List<Object[]> results = attendanceRepository.getMonthlyAttendanceSummary(startDate, endDate);
//        List<Map<String, Object>> summary = new ArrayList<>();
//
//        for (Object[] result : results) {
//            Map<String, Object> employeeData = new HashMap<>();
//            employeeData.put("employeeId", result[0]);
//            employeeData.put("firstName", result[1]);
//            employeeData.put("lastName", result[2]);
//            employeeData.put("totalDays", result[3]);
//            employeeData.put("presentDays", result[4]);
//            employeeData.put("absentDays", result[5]);
//            employeeData.put("lateDays", result[6]);
//            employeeData.put("halfDays", result[7]);
//            employeeData.put("totalOvertimeHours", result[8]);
//            summary.add(employeeData);
//        }
//
//        Map<String, Object> response = new HashMap<>();
//        response.put("summary", summary);
//        response.put("period", startDate + " to " + endDate);
//        return response;
//    }

    public Map<String, Object> getDailyAttendanceReport(LocalDate date) {
        Optional<Object[]> result = attendanceRepository.getDailyAttendanceReport(date);
        if (result.isPresent()) {
            Object[] data = result.get();
            Map<String, Object> report = new HashMap<>();
            report.put("attendanceDate", data[0]);
            report.put("totalEmployees", data[1]);
            report.put("presentCount", data[2]);
            report.put("absentCount", data[3]);
            report.put("lateCount", data[4]);
            report.put("halfDayCount", data[5]);
            report.put("averageHoursWorked", data[6]);
            return report;
        }
        throw new RuntimeException("No attendance data found for date: " + date);
    }

//    public List<Map<String, Object>> getEmployeeAttendanceWithDetails(Long employeeId, LocalDate startDate, LocalDate endDate) {
//        List<Object[]> results = attendanceRepository.findEmployeeAttendanceWithDetails(employeeId, startDate, endDate);
//        List<Map<String, Object>> attendanceList = new ArrayList<>();
//
//        for (Object[] result : results) {
//            Attendance attendance = (Attendance) result[0];
//            String firstName = (String) result[1];
//            String lastName = (String) result[2];
//
//            Map<String, Object> attendanceData = new HashMap<>();
//            attendanceData.put("attendance", attendance);
//            attendanceData.put("employeeName", firstName + " " + lastName);
//            attendanceList.add(attendanceData);
//        }
//        return attendanceList;
//    }

//    public List<Map<String, Object>> getAttendanceStatisticsByEmployee(LocalDate startDate, LocalDate endDate) {
//        List<Object[]> results = attendanceRepository.getAttendanceStatisticsByEmployee(startDate, endDate);
//        List<Map<String, Object>> statistics = new ArrayList<>();
//
//        for (Object[] result : results) {
//            Map<String, Object> stats = new HashMap<>();
//            stats.put("employeeId", result[0]);
//            stats.put("totalRecords", result[1]);
//            stats.put("averageHoursWorked", result[2]);
//            stats.put("totalOvertimeHours", result[3]);
//            stats.put("presentDays", result[4]);
//            statistics.add(stats);
//        }
//        return statistics;
//    }

    public List<Attendance> getLateArrivalsForPeriod(LocalDate startDate, LocalDate endDate) {
        return attendanceRepository.findLateArrivalsForPeriod(startDate, endDate);
    }

//    public List<Map<String, Object>> getCheckInPatterns(LocalDate startDate, LocalDate endDate) {
//        List<Object[]> results = attendanceRepository.getCheckInPatterns(startDate, endDate);
//        List<Map<String, Object>> patterns = new ArrayList<>();
//
//        for (Object[] result : results) {
//            Map<String, Object> pattern = new HashMap<>();
//            pattern.put("hour", result[0]);
//            pattern.put("count", result[1]);
//            patterns.add(pattern);
//        }
//        return patterns;
//    }

    public Optional<Attendance> getAttendanceByEmployeeAndDate(Long employeeId, LocalDate date) {
        return attendanceRepository.findByEmployeeIdAndAttendanceDate(employeeId, date);
    }
}
