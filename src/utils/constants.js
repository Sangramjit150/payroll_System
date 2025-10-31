// src/utils/constants.js
export const DEPARTMENTS = [
  'HR',
  'FINANCE',
  'ENGINEERING',
  'MARKETING',
  'SALES',
  'OPERATIONS',
  'IT',
  'CUSTOMER_SERVICE'
];

export const POSITIONS = [
  'MANAGER',
  'DEVELOPER',
  'ANALYST',
  'SPECIALIST',
  'DIRECTOR',
  'ASSOCIATE',
  'SENIOR_DEVELOPER',
  'TEAM_LEAD'
];

export const PAYROLL_STATUS = {
  PENDING: 'PENDING',
  PROCESSED: 'PROCESSED',
  PAID: 'PAID',
  FAILED: 'FAILED'
};

export const ATTENDANCE_STATUS = {
  PRESENT: 'PRESENT',
  ABSENT: 'ABSENT',
  LATE: 'LATE',
  HALF_DAY: 'HALF_DAY',
  HOLIDAY: 'HOLIDAY'
};

export const API_BASE_URL = 'http://localhost:8080/api';
