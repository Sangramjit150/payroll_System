package com.example.PayrollSystem.EmployeePayroll.repository;

import com.example.PayrollSystem.EmployeePayroll.model.Attendance;
import com.example.PayrollSystem.EmployeePayroll.model.AttendanceStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Repository
public interface AttendanceRepository extends JpaRepository<Attendance, Long> {

    // Find attendance by employee ID
    List<Attendance> findByEmployeeId(Long employeeId);

    // Find attendance by employee ID and date range
    @Query("SELECT a FROM Attendance a WHERE a.employee.id = :employeeId AND a.attendanceDate BETWEEN :startDate AND :endDate")
    List<Attendance> findByEmployeeIdAndDateRange(@Param("employeeId") Long employeeId,
                                                  @Param("startDate") LocalDate startDate,
                                                  @Param("endDate") LocalDate endDate);

    // Find attendance by date
    List<Attendance> findByAttendanceDate(LocalDate attendanceDate);

    // Find attendance by status
    List<Attendance> findByStatus(AttendanceStatus status);

    // Find specific attendance record for employee on date
    Optional<Attendance> findByEmployeeIdAndAttendanceDate(Long employeeId, LocalDate attendanceDate);

    // Daily attendance report
    @Query("SELECT a.attendanceDate, " +
            "COUNT(a), " +
            "SUM(CASE WHEN a.status = 'PRESENT' THEN 1 ELSE 0 END), " +
            "SUM(CASE WHEN a.status = 'ABSENT' THEN 1 ELSE 0 END), " +
            "SUM(CASE WHEN a.status = 'LATE' THEN 1 ELSE 0 END), " +
            "SUM(CASE WHEN a.status = 'HALF_DAY' THEN 1 ELSE 0 END) " +
            "FROM Attendance a " +
            "WHERE a.attendanceDate = :date " +
            "GROUP BY a.attendanceDate")
    Optional<Object[]> getDailyAttendanceReport(@Param("date") LocalDate date);

    // Find late arrivals for a period
    @Query("SELECT a FROM Attendance a WHERE a.status = 'LATE' AND a.attendanceDate BETWEEN :startDate AND :endDate")
    List<Attendance> findLateArrivalsForPeriod(@Param("startDate") LocalDate startDate,
                                               @Param("endDate") LocalDate endDate);
}