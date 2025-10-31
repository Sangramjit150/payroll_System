// src/pages/DashboardPage.js
import React, { useState, useEffect } from 'react';
import {
  Container,
  Grid,
  Typography,
  Box,
  CircularProgress,
  Alert,
} from '@mui/material';
import StatsCard from '../components/dashboard/StatsCard';
import RecentActivities from '../components/dashboard/RecentActivities';
import DepartmentChart from '../components/dashboard/DepartmentChart';
import dashboardService from '../services/dashboardService';

const DashboardPage = () => {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const data = await dashboardService.getDashboardData();
      setDashboardData(data);
      setError('');
    } catch (err) {
      setError('Failed to load dashboard data');
      console.error('Dashboard error:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom sx={{ fontWeight: 'bold' }}>
        Dashboard Overview
      </Typography>

      <Grid container spacing={3}>
        {/* Stats Cards */}
        <Grid item xs={12} sm={6} md={3}>
          <StatsCard
            title="Total Employees"
            value={dashboardData?.totalEmployees || 0}
            icon="people"
            color="#1976d2"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatsCard
            title="Total Payrolls"
            value={dashboardData?.totalPayrolls || 0}
            icon="payment"
            color="#2e7d32"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatsCard
            title="Pending Payrolls"
            value={dashboardData?.pendingPayrolls || 0}
            icon="pending"
            color="#ed6c02"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatsCard
            title="Today's Attendance"
            value={dashboardData?.todayAttendance || 0}
            icon="schedule"
            color="#9c27b0"
          />
        </Grid>

        {/* Department Chart */}
        <Grid item xs={12} md={8}>
          <DepartmentChart data={dashboardData?.departmentWiseEmployees} />
        </Grid>

        {/* Recent Activities */}
        <Grid item xs={12} md={4}>
          <RecentActivities
            recentEmployees={dashboardData?.recentEmployees}
            recentPayrolls={dashboardData?.recentPayrolls}
          />
        </Grid>

        {/* Additional Stats Row */}
        <Grid item xs={12} sm={6} md={3}>
          <StatsCard
            title="Departments"
            value={dashboardData?.departmentCount || 0}
            icon="business"
            color="#d32f2f"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatsCard
            title="Average Salary"
            value={`$${Math.round(dashboardData?.averageSalary || 0).toLocaleString()}`}
            icon="attach_money"
            color="#388e3c"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatsCard
            title="Paid Payrolls"
            value={dashboardData?.paidPayrolls || 0}
            icon="check_circle"
            color="#2e7d32"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatsCard
            title="Total Payroll Amount"
            value={`$${Math.round(dashboardData?.totalPayrollAmount || 0).toLocaleString()}`}
            icon="account_balance"
            color="#1565c0"
          />
        </Grid>
      </Grid>
    </Container>
  );
};

export default DashboardPage;
