// src/components/employees/EmployeeCard.js
import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  Box,
  Chip,
  Divider,
  Grid,
} from '@mui/material';
import {
  Email as EmailIcon,
  Phone as PhoneIcon,
  Business as BusinessIcon,
  Work as WorkIcon,
  CalendarToday as CalendarIcon,
  AccountBalance as BankIcon,
} from '@mui/icons-material';

const EmployeeCard = ({ employee }) => {
  const formatSalary = (salary) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(salary);
  };

  const getDepartmentColor = (department) => {
    const colors = {
      HR: 'primary',
      FINANCE: 'success',
      ENGINEERING: 'warning',
      MARKETING: 'info',
      SALES: 'secondary',
      OPERATIONS: 'default',
      IT: 'error',
      CUSTOMER_SERVICE: 'success',
    };
    return colors[department] || 'default';
  };

  return (
    <Card sx={{ maxWidth: 500, margin: 'auto' }}>
      <CardContent>
        {/* Header */}
        <Box sx={{ textAlign: 'center', mb: 2 }}>
          <Typography variant="h5" gutterBottom fontWeight="bold">
            {employee.firstName} {employee.lastName}
          </Typography>
          <Typography variant="body2" color="textSecondary" gutterBottom>
            Employee ID: {employee.id}
          </Typography>
          <Chip
            label={employee.department?.replace('_', ' ') || 'N/A'}
            color={getDepartmentColor(employee.department)}
            sx={{ mb: 1 }}
          />
          <Chip
            label={employee.position?.replace('_', ' ') || 'N/A'}
            variant="outlined"
            sx={{ ml: 1 }}
          />
        </Box>

        <Divider sx={{ my: 2 }} />

        {/* Details */}
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
              <EmailIcon color="action" sx={{ mr: 1 }} />
              <Typography variant="body2">{employee.email}</Typography>
            </Box>
          </Grid>

          {employee.phoneNumber && (
            <Grid item xs={12}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                <PhoneIcon color="action" sx={{ mr: 1 }} />
                <Typography variant="body2">{employee.phoneNumber}</Typography>
              </Box>
            </Grid>
          )}

          <Grid item xs={12}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
              <CalendarIcon color="action" sx={{ mr: 1 }} />
              <Typography variant="body2">
                Hired: {new Date(employee.hireDate).toLocaleDateString()}
              </Typography>
            </Box>
          </Grid>

          <Grid item xs={12}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
              <BusinessIcon color="action" sx={{ mr: 1 }} />
              <Typography variant="body2" fontWeight="medium">
                Salary: {formatSalary(employee.baseSalary)}
              </Typography>
            </Box>
          </Grid>

          {employee.bankName && (
            <Grid item xs={12}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                <BankIcon color="action" sx={{ mr: 1 }} />
                <Typography variant="body2">
                  {employee.bankName} • {employee.bankAccountNumber || 'No account'}
                </Typography>
              </Box>
            </Grid>
          )}
        </Grid>
      </CardContent>
    </Card>
  );
};

export default EmployeeCard;
