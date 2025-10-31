// src/components/dashboard/StatsCard.js
import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  Box,
} from '@mui/material';
import {
  People as PeopleIcon,
  Payment as PaymentIcon,
  Pending as PendingIcon,
  Schedule as ScheduleIcon,
  Business as BusinessIcon,
  AttachMoney as MoneyIcon,
  CheckCircle as CheckIcon,
  AccountBalance as BalanceIcon,
} from '@mui/icons-material';

const iconMap = {
  people: PeopleIcon,
  payment: PaymentIcon,
  pending: PendingIcon,
  schedule: ScheduleIcon,
  business: BusinessIcon,
  attach_money: MoneyIcon,
  check_circle: CheckIcon,
  account_balance: BalanceIcon,
};

const StatsCard = ({ title, value, icon, color = '#1976d2' }) => {
  const IconComponent = iconMap[icon] || PeopleIcon;

  return (
    <Card
      sx={{
        height: '100%',
        transition: 'transform 0.2s, box-shadow 0.2s',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: 4,
        },
      }}
    >
      <CardContent>
        <Box display="flex" alignItems="center" justifyContent="space-between">
          <Box>
            <Typography color="textSecondary" gutterBottom variant="overline">
              {title}
            </Typography>
            <Typography variant="h4" component="h2" sx={{ fontWeight: 'bold' }}>
              {value}
            </Typography>
          </Box>
          <Box
            sx={{
              backgroundColor: `${color}15`,
              borderRadius: '50%',
              padding: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <IconComponent sx={{ color: color, fontSize: 30 }} />
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
};

export default StatsCard;
