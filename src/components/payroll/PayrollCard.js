// src/components/payroll/PayrollCard.js - UPDATED
import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  Box,
  Chip,
  Divider,
  Grid,
  List,
  ListItem,
  ListItemText,
} from '@mui/material';
import {
  Person as PersonIcon,
  CalendarToday as CalendarIcon,
  Payment as PaymentIcon,
  AccountBalance as BankIcon,
  TrendingUp as TrendingIcon,
} from '@mui/icons-material';
import { dataHelpers } from '../../utils/dataHelpers';

const PayrollCard = ({ payroll }) => {
  const getStatusColor = (status) => {
    return dataHelpers.getPayrollStatusColor(status);
  };

  const earnings = [
    { label: 'Basic Salary', amount: payroll.basicSalary || 0 },
    { label: 'Overtime Pay', amount: payroll.overtimePay || 0 },
    { label: 'Bonus', amount: payroll.bonus || 0 },
    { label: 'Allowances', amount: payroll.allowances || 0 },
  ];

  const deductions = [
    { label: 'Tax Amount', amount: payroll.taxAmount || 0 },
    { label: 'Deductions', amount: payroll.deductions || 0 },
  ];

  const grossSalary = earnings.reduce((sum, item) => sum + item.amount, 0);
  const totalDeductions = deductions.reduce((sum, item) => sum + item.amount, 0);

  return (
    <Card sx={{ maxWidth: 600, margin: 'auto' }}>
      <CardContent>
        {/* Header */}
        <Box sx={{ textAlign: 'center', mb: 3 }}>
          <Typography variant="h5" gutterBottom fontWeight="bold">
            Payroll Details
          </Typography>
          <Chip
            label={payroll.status || 'UNKNOWN'}
            color={getStatusColor(payroll.status)}
            sx={{ mb: 1 }}
          />
          <Typography variant="body2" color="textSecondary">
            ID: {payroll.id}
          </Typography>
        </Box>

        <Divider sx={{ my: 2 }} />

        {/* Employee and Period Info */}
        <Grid container spacing={2} sx={{ mb: 3 }}>
          <Grid item xs={12} sm={6}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
              <PersonIcon color="action" sx={{ mr: 1 }} />
              <Box>
                <Typography variant="subtitle2" fontWeight="bold">
                  {dataHelpers.getEmployeeName(payroll)}
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  {dataHelpers.getEmployeeDepartment(payroll)}
                </Typography>
              </Box>
            </Box>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
              <CalendarIcon color="action" sx={{ mr: 1 }} />
              <Box>
                <Typography variant="body2">
                  Period: {payroll.payPeriod || 'N/A'}
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  Pay Date: {payroll.payDate ? new Date(payroll.payDate).toLocaleDateString() : 'N/A'}
                </Typography>
              </Box>
            </Box>
          </Grid>
        </Grid>

        {/* Earnings and Deductions */}
        <Grid container spacing={3}>
          {/* Earnings */}
          <Grid item xs={12} md={6}>
            <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center' }}>
              <TrendingIcon color="success" sx={{ mr: 1 }} />
              Earnings
            </Typography>
            <List dense>
              {earnings.map((item, index) => (
                <ListItem key={index}>
                  <ListItemText
                    primary={item.label}
                    secondary={dataHelpers.formatCurrency(item.amount)}
                  />
                </ListItem>
              ))}
              <Divider />
              <ListItem>
                <ListItemText
                  primary="Gross Salary"
                  primaryTypographyProps={{ fontWeight: 'bold' }}
                  secondary={dataHelpers.formatCurrency(grossSalary)}
                  secondaryTypographyProps={{ fontWeight: 'bold', color: 'success.main' }}
                />
              </ListItem>
            </List>
          </Grid>

          {/* Deductions */}
          <Grid item xs={12} md={6}>
            <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center' }}>
              <PaymentIcon color="error" sx={{ mr: 1 }} />
              Deductions
            </Typography>
            <List dense>
              {deductions.map((item, index) => (
                <ListItem key={index}>
                  <ListItemText
                    primary={item.label}
                    secondary={dataHelpers.formatCurrency(item.amount)}
                  />
                </ListItem>
              ))}
              <Divider />
              <ListItem>
                <ListItemText
                  primary="Total Deductions"
                  primaryTypographyProps={{ fontWeight: 'bold' }}
                  secondary={dataHelpers.formatCurrency(totalDeductions)}
                  secondaryTypographyProps={{ fontWeight: 'bold', color: 'error.main' }}
                />
              </ListItem>
            </List>
          </Grid>
        </Grid>

        {/* Net Salary */}
        <Box
          sx={{
            mt: 3,
            p: 2,
            bgcolor: 'primary.main',
            color: 'white',
            borderRadius: 1,
            textAlign: 'center'
          }}
        >
          <Typography variant="h6" gutterBottom>
            Net Salary
          </Typography>
          <Typography variant="h4" fontWeight="bold">
            {dataHelpers.formatCurrency(payroll.netSalary)}
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
};

export default PayrollCard;
