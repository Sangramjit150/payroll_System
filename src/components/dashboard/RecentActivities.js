// src/components/dashboard/RecentActivities.js
import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Divider,
  Box,
  Chip,
} from '@mui/material';
import {
  Person as PersonIcon,
  Payment as PaymentIcon,
  TrendingUp as TrendingUpIcon,
} from '@mui/icons-material';

const RecentActivities = ({ recentEmployees = [], recentPayrolls = [] }) => {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString();
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'PAID': return 'success';
      case 'PENDING': return 'warning';
      case 'PROCESSED': return 'info';
      default: return 'default';
    }
  };

  return (
    <Card sx={{ height: '100%' }}>
      <CardContent>
        <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center' }}>
          <TrendingUpIcon sx={{ mr: 1 }} />
          Recent Activities
        </Typography>

        <Typography variant="subtitle1" color="primary" gutterBottom>
          New Employees
        </Typography>
        <List dense>
          {recentEmployees.slice(0, 3).map((employee, index) => (
            <ListItem key={index}>
              <ListItemIcon>
                <PersonIcon color="primary" />
              </ListItemIcon>
              <ListItemText
                primary={employee.name}
                secondary={`${employee.department} • ${formatDate(employee.hireDate)}`}
              />
            </ListItem>
          ))}
          {recentEmployees.length === 0 && (
            <ListItem>
              <ListItemText primary="No recent employees" />
            </ListItem>
          )}
        </List>

        <Divider sx={{ my: 2 }} />

        <Typography variant="subtitle1" color="primary" gutterBottom>
          Recent Payrolls
        </Typography>
        <List dense>
          {recentPayrolls.slice(0, 3).map((payroll, index) => (
            <ListItem key={index}>
              <ListItemIcon>
                <PaymentIcon color="secondary" />
              </ListItemIcon>
              <ListItemText
                primary={payroll.employeeName}
                secondary={
                  <Box>
                    <Typography variant="body2" component="span">
                      {payroll.payPeriod} • ${payroll.netSalary}
                    </Typography>
                    <Chip
                      label={payroll.status}
                      size="small"
                      color={getStatusColor(payroll.status)}
                      sx={{ ml: 1, height: 20 }}
                    />
                  </Box>
                }
              />
            </ListItem>
          ))}
          {recentPayrolls.length === 0 && (
            <ListItem>
              <ListItemText primary="No recent payrolls" />
            </ListItem>
          )}
        </List>
      </CardContent>
    </Card>
  );
};

export default RecentActivities;
