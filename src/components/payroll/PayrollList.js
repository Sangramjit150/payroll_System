// src/components/payroll/PayrollList.js - COMPLETELY REWRITTEN
import React, { useState, useEffect, useCallback } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Chip,
  Box,
  Typography,
  Tooltip,
  Menu,
  MenuItem,
  Alert,
} from '@mui/material';
import {
  Visibility as ViewIcon,
  MoreVert as MoreIcon,
  Payment as PaymentIcon,
  Pending as PendingIcon,
  CheckCircle as PaidIcon,
  Error as FailedIcon,
} from '@mui/icons-material';
import payrollService from '../../services/payrollService';
import { dataHelpers } from '../../utils/dataHelpers';
import enhancedPayrollService from '../../services/enhancedPayrollService';

const PayrollList = ({ onView, refresh, statusFilter = 'ALL' }) => {
  const [payrolls, setPayrolls] = useState([]);
  const [filteredPayrolls, setFilteredPayrolls] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [actionMenu, setActionMenu] = useState({ anchor: null, payroll: null });

  // Fetch payrolls with error handling
  const fetchPayrolls = useCallback(async () => {
  try {
    setLoading(true);
    setError('');
    const data = await enhancedPayrollService.getAllPayrollsWithEmployees();
    console.log('Enhanced payrolls fetched:', data);
    setPayrolls(data);
  } catch (err) {
    console.error('Error in fetchPayrolls:', err);
    setError('Failed to load payroll data. Please check your backend connection.');
    setPayrolls([]);
  } finally {
    setLoading(false);
  }
}, []);

  useEffect(() => {
    fetchPayrolls();
  }, [fetchPayrolls, refresh]);

  // Filter payrolls based on status
  useEffect(() => {
    if (statusFilter === 'ALL') {
      setFilteredPayrolls(payrolls);
    } else {
      const filtered = payrolls.filter(payroll =>
        payroll.status === statusFilter
      );
      setFilteredPayrolls(filtered);
    }
  }, [payrolls, statusFilter]);

  const handleActionClick = (event, payroll) => {
    setActionMenu({ anchor: event.currentTarget, payroll });
  };

  const handleActionClose = () => {
    setActionMenu({ anchor: null, payroll: null });
  };

  const handleStatusUpdate = async (newStatus) => {
    if (!actionMenu.payroll) return;

    try {
      await payrollService.updatePayrollStatus(actionMenu.payroll.id, newStatus);
      fetchPayrolls(); // Refresh list
      handleActionClose();
    } catch (error) {
      console.error('Error updating payroll status:', error);
      alert('Failed to update payroll status');
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'PAID': return <PaidIcon fontSize="small" />;
      case 'PENDING': return <PendingIcon fontSize="small" />;
      case 'PROCESSED': return <PaymentIcon fontSize="small" />;
      case 'FAILED': return <FailedIcon fontSize="small" />;
      default: return <PendingIcon fontSize="small" />;
    }
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="200px">
        <Typography>Loading payroll data...</Typography>
      </Box>
    );
  }

  if (error) {
    return (
      <Alert severity="error" sx={{ mb: 2 }}>
        {error}
      </Alert>
    );
  }

  return (
    <>
      <TableContainer component={Paper}>
        <Table sx={{ minWidth: 650 }} aria-label="payroll table">
          <TableHead>
            <TableRow>
              <TableCell><strong>Employee</strong></TableCell>
              <TableCell><strong>Pay Period</strong></TableCell>
              <TableCell><strong>Pay Date</strong></TableCell>
              <TableCell><strong>Basic Salary</strong></TableCell>
              <TableCell><strong>Deductions</strong></TableCell>
              <TableCell><strong>Net Salary</strong></TableCell>
              <TableCell><strong>Status</strong></TableCell>
              <TableCell><strong>Actions</strong></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredPayrolls.map((payroll) => (
              <TableRow key={payroll.id} hover>
                <TableCell>
                  <Box>
                    <Typography variant="subtitle2" fontWeight="bold">
                      {dataHelpers.getEmployeeName(payroll)}
                    </Typography>
                    <Typography variant="body2" color="textSecondary">
                      {dataHelpers.getEmployeeDepartment(payroll)}
                    </Typography>
                  </Box>
                </TableCell>
                <TableCell>
                  <Typography variant="body2" fontWeight="medium">
                    {payroll.payPeriod}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Typography variant="body2">
                    {payroll.payDate ? new Date(payroll.payDate).toLocaleDateString() : 'N/A'}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Typography variant="body2" fontWeight="medium">
                    {dataHelpers.formatCurrency(payroll.basicSalary)}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Typography variant="body2" color="error.main">
                    -{dataHelpers.formatCurrency((payroll.deductions || 0) + (payroll.taxAmount || 0))}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Typography variant="body1" fontWeight="bold" color="primary.main">
                    {dataHelpers.formatCurrency(payroll.netSalary)}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Chip
                    icon={getStatusIcon(payroll.status)}
                    label={payroll.status || 'UNKNOWN'}
                    color={dataHelpers.getPayrollStatusColor(payroll.status)}
                    size="small"
                    variant={payroll.status === 'PENDING' ? 'outlined' : 'filled'}
                  />
                </TableCell>
                <TableCell>
                  <Box sx={{ display: 'flex', gap: 1 }}>
                    <Tooltip title="View Details">
                      <IconButton
                        size="small"
                        color="info"
                        onClick={() => onView(payroll)}
                      >
                        <ViewIcon />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="More Actions">
                      <IconButton
                        size="small"
                        onClick={(e) => handleActionClick(e, payroll)}
                      >
                        <MoreIcon />
                      </IconButton>
                    </Tooltip>
                  </Box>
                </TableCell>
              </TableRow>
            ))}
            {filteredPayrolls.length === 0 && (
              <TableRow>
                <TableCell colSpan={8} align="center" sx={{ py: 3 }}>
                  <Typography color="textSecondary">
                    {statusFilter !== 'ALL'
                      ? `No ${statusFilter.toLowerCase()} payrolls found`
                      : 'No payroll records found. Generate your first payroll to get started!'
                    }
                  </Typography>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Action Menu */}
      <Menu
        anchorEl={actionMenu.anchor}
        open={Boolean(actionMenu.anchor)}
        onClose={handleActionClose}
      >
        <MenuItem
          onClick={() => handleStatusUpdate('PROCESSED')}
          disabled={actionMenu.payroll?.status === 'PROCESSED'}
        >
          Mark as Processed
        </MenuItem>
        <MenuItem
          onClick={() => handleStatusUpdate('PAID')}
          disabled={actionMenu.payroll?.status === 'PAID'}
        >
          Mark as Paid
        </MenuItem>
        <MenuItem
          onClick={() => handleStatusUpdate('FAILED')}
          disabled={actionMenu.payroll?.status === 'FAILED'}
        >
          Mark as Failed
        </MenuItem>
        <MenuItem
          onClick={() => handleStatusUpdate('PENDING')}
          disabled={actionMenu.payroll?.status === 'PENDING'}
        >
          Mark as Pending
        </MenuItem>
      </Menu>
    </>
  );
};

export default PayrollList;
