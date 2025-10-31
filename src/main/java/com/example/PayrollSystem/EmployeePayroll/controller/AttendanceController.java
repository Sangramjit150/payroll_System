package com.example.PayrollSystem.EmployeePayroll.controller;

import com.example.PayrollSystem.EmployeePayroll.model.Attendance;
import com.example.PayrollSystem.EmployeePayroll.service.AttendanceService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/attendances")
@CrossOrigin(origins = "http://localhost:3000")
public class AttendanceController {

    @Autowired
    private AttendanceService attendanceService;

    // GET all attendances
    @GetMapping
    public ResponseEntity<?> getAllAttendances() {
        try {
            List<Attendance> attendances = attendanceService.getAllAttendances();
            return ResponseEntity.ok(attendances);
        } catch (Exception e) {
            return ResponseEntity.internalServerError().body("Error fetching attendances: " + e.getMessage());
        }
    }

    // GET attendance by ID
    @GetMapping("/{id}")
    public ResponseEntity<?> getAttendanceById(@PathVariable Long id) {
        try {
            Optional<Attendance> attendance = attendanceService.getAttendanceById(id);
            if (attendance.isPresent()) {
                return ResponseEntity.ok(attendance.get());
            } else {
                return ResponseEntity.notFound().build();
            }
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error fetching attendance: " + e.getMessage());
        }
    }

    // POST create new attendance
    @PostMapping
    public ResponseEntity<?> createAttendance(@Valid @RequestBody Attendance attendance) {
        try {
            Attendance createdAttendance = attendanceService.createAttendance(attendance);
            return ResponseEntity.ok(createdAttendance);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        } catch (Exception e) {
            return ResponseEntity.internalServerError().body("Error creating attendance: " + e.getMessage());
        }
    }

    // PUT update attendance
    @PutMapping("/{id}")
    public ResponseEntity<?> updateAttendance(@PathVariable Long id, @Valid @RequestBody Attendance attendanceDetails) {
        try {
            Attendance updatedAttendance = attendanceService.updateAttendance(id, attendanceDetails);
            return ResponseEntity.ok(updatedAttendance);
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        } catch (Exception e) {
            return ResponseEntity.internalServerError().body("Error updating attendance: " + e.getMessage());
        }
    }

    // DELETE attendance
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteAttendance(@PathVariable Long id) {
        try {
            attendanceService.deleteAttendance(id);
            return ResponseEntity.ok().body("Attendance deleted successfully");
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        } catch (Exception e) {
            return ResponseEntity.internalServerError().body("Error deleting attendance: " + e.getMessage());
        }
    }

    // GET attendance by employee ID
    @GetMapping("/employee/{employeeId}")
    public ResponseEntity<?> getAttendanceByEmployeeId(@PathVariable Long employeeId) {
        try {
            List<Attendance> attendances = attendanceService.getAttendanceByEmployeeId(employeeId);
            return ResponseEntity.ok(attendances);
        } catch (Exception e) {
            return ResponseEntity.internalServerError().body("Error fetching employee attendance: " + e.getMessage());
        }
    }

    // GET attendance by employee and date range
    @GetMapping("/employee/{employeeId}/range")
    public ResponseEntity<?> getAttendanceByEmployeeAndDateRange(
            @PathVariable Long employeeId,
            @RequestParam @DateTimeFormat(pattern = "yyyy-MM-dd") LocalDate startDate,
            @RequestParam @DateTimeFormat(pattern = "yyyy-MM-dd") LocalDate endDate) {
        try {
            List<Attendance> attendances = attendanceService.getAttendanceByEmployeeAndDateRange(employeeId, startDate, endDate);
            return ResponseEntity.ok(attendances);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error fetching attendance range: " + e.getMessage());
        }
    }

    // GET attendance by date
    @GetMapping("/date/{date}")
    public ResponseEntity<?> getAttendanceByDate(@PathVariable @DateTimeFormat(pattern = "yyyy-MM-dd") LocalDate date) {
        try {
            List<Attendance> attendances = attendanceService.getAttendanceByDate(date);
            return ResponseEntity.ok(attendances);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error fetching attendance by date: " + e.getMessage());
        }
    }

    // GET attendance by status
    @GetMapping("/status/{status}")
    public ResponseEntity<?> getAttendanceByStatus(@PathVariable String status) {
        try {
            List<Attendance> attendances = attendanceService.getAttendanceByStatus(status);
            return ResponseEntity.ok(attendances);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error fetching attendance by status: " + e.getMessage());
        }
    }

    // GET attendance by employee and specific date
    @GetMapping("/employee/{employeeId}/date/{date}")
    public ResponseEntity<?> getAttendanceByEmployeeAndDate(
            @PathVariable Long employeeId,
            @PathVariable @DateTimeFormat(pattern = "yyyy-MM-dd") LocalDate date) {
        try {
            Optional<Attendance> attendance = attendanceService.getAttendanceByEmployeeAndDate(employeeId, date);
            if (attendance.isPresent()) {
                return ResponseEntity.ok(attendance.get());
            } else {
                return ResponseEntity.notFound().build();
            }
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error fetching attendance: " + e.getMessage());
        }
    }
}