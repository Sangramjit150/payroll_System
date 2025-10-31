// src/pages/PayrollPage.js
import React, { useState } from 'react';
import {
  Container,
  Typography,
  Button,
  Box,
  Paper,
  Dialog,
  Grid,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from '@mui/material';
import { Add as AddIcon } from '@mui/icons-material';
import PayrollList from '../components/payroll/PayrollList';
import PayrollForm from '../components/payroll/PayrollForm';
import PayrollCard from '../components/payroll/PayrollCard';

const PayrollPage = () => {
  const [formOpen, setFormOpen] = useState(false);
  const [viewDialogOpen, setViewDialogOpen] = useState(false);
  const [selectedPayroll, setSelectedPayroll] = useState(null);
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [refresh, setRefresh] = useState(0);

  const handleGeneratePayroll = () => {
    setFormOpen(true);
  };

  const handleViewPayroll = (payroll) => {
    setSelectedPayroll(payroll);
    setViewDialogOpen(true);
  };

  const handleSavePayroll = () => {
    setRefresh(prev => prev + 1); // Trigger refresh
  };

  return (
    <Container maxWidth="xl" sx={{ mt: 4, mb: 4 }}>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom fontWeight="bold">
          Payroll Management
        </Typography>
        <Typography variant="body1" color="textSecondary">
          Generate and manage employee payrolls, track payments, and view payroll history.
        </Typography>
      </Box>

      {/* Actions Bar */}
      <Paper sx={{ p: 2, mb: 3 }}>
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} md={6}>
            <FormControl size="small" sx={{ minWidth: 200 }}>
              <InputLabel>Filter by Status</InputLabel>
              <Select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                label="Filter by Status"
              >
                <MenuItem value="ALL">All Status</MenuItem>
                <MenuItem value="PENDING">Pending</MenuItem>
                <MenuItem value="PROCESSED">Processed</MenuItem>
                <MenuItem value="PAID">Paid</MenuItem>
                <MenuItem value="FAILED">Failed</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} md={6} sx={{ textAlign: { md: 'right' } }}>
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={handleGeneratePayroll}
              size="large"
            >
              Generate Payroll
            </Button>
          </Grid>
        </Grid>
      </Paper>

      {/* Payroll List */}
      <PayrollList
        onView={handleViewPayroll}
        refresh={refresh}
      />

      {/* Payroll Form Dialog */}
      <PayrollForm
        open={formOpen}
        onClose={() => setFormOpen(false)}
        onSave={handleSavePayroll}
      />

      {/* Payroll View Dialog */}
      <Dialog
        open={viewDialogOpen}
        onClose={() => setViewDialogOpen(false)}
        maxWidth="md"
        fullWidth
      >
        <Box sx={{ p: 3 }}>
          {selectedPayroll && <PayrollCard payroll={selectedPayroll} />}
          <Box sx={{ mt: 2, textAlign: 'center' }}>
            <Button
              onClick={() => setViewDialogOpen(false)}
              variant="outlined"
            >
              Close
            </Button>
          </Box>
        </Box>
      </Dialog>
    </Container>
  );
};

export default PayrollPage;
