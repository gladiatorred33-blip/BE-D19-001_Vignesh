const express = require('express');
const logger = require('./logger');

const app = express();
app.use(express.json());

// Temporary mock in-memory array database
let employees = [
  { id: 1, name: 'Vignesh', role: 'Backend Developer', department: 'Engineering' },
  { id: 2, name: 'Alex Pierce', role: 'QA Lead', department: 'Testing' }
];

// Global Middleware to log all incoming HTTP requests via Winston
app.use((req, res, next) => {
  logger.info(`Incoming Request: ${req.method} ${req.url}`);
  next();
});

/**
 * 1. Health Check API
 */
app.get('/api/health', (req, res) => {
  const healthInfo = {
    status: 'UP',
    timestamp: new Date().toISOString(),
    uptime: `${process.uptime().toFixed(2)}s`,
    memoryUsage: process.memoryUsage()
  };
  logger.info('Health Check API hit - System Status: UP');
  res.status(200).json(healthInfo);
});

/**
 * 2. Employee APIs
 */
// GET all employees
app.get('/api/employees', (req, res) => {
  res.status(200).json(employees);
});

// POST register a new employee
app.post('/api/employees', (req, res) => {
  const { name, role, department } = req.body;

  if (!name || !role || !department) {
    logger.warn('Failed to create employee: Missing structural fields');
    return res.status(400).json({ error: 'Validation Failed. fields "name", "role", and "department" are required' });
  }

  const newEmployee = {
    id: employees.length + 1,
    name,
    role,
    department
  };

  employees.push(newEmployee);
  logger.info(`Success: Employee registered with ID ${newEmployee.id}`);
  res.status(201).json(newEmployee);
});

/**
 * 3. Simulated API Performance Endpoint
 */
app.get('/api/performance-test', async (req, res) => {
  const hrStart = process.hrtime();
  
  // Artificially simulate 150ms structural database processing latency
  await new Promise(resolve => setTimeout(resolve, 150)); 
  
  const hrDiff = process.hrtime(hrStart);
  const runtimeExecutionMs = (hrDiff[0] * 1e3 + hrDiff[1] * 1e-6).toFixed(2);
  
  logger.info(`Performance check metric resolved in: ${runtimeExecutionMs}ms`);
  res.status(200).json({
    status: 'Performance Verified',
    calculatedLatency: `${runtimeExecutionMs}ms`
  });
});

module.exports = app;