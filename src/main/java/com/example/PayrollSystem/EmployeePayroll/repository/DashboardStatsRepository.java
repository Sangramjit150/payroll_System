package com.example.PayrollSystem.EmployeePayroll.repository;

import com.example.PayrollSystem.EmployeePayroll.model.DashboardStats;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Repository
public interface DashboardStatsRepository extends JpaRepository<DashboardStats, Long> {

    // Find latest dashboard stats
    Optional<DashboardStats> findTopByOrderByStatDateDesc();

    // Find stats by date range
    List<DashboardStats> findByStatDateBetween(LocalDateTime start, LocalDateTime end);

    // Get stats for the last N days
    @Query("SELECT d FROM DashboardStats d WHERE d.statDate >= :startDate ORDER BY d.statDate DESC")
    List<DashboardStats> findRecentStats(LocalDateTime startDate);
}
