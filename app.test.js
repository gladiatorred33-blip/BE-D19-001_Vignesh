const request = require('supertest');
const app = require('./app');

describe('Backend System Automation Tests (BE-D19-001)', () => {
  
  // Test case for Health Check
  describe('GET /api/health', () => {
    it('should evaluate with status 200 and report metrics stability', async () => {
      const response = await request(app).get('/api/health');
      expect(response.statusCode).toBe(200);
      expect(response.body).toHaveProperty('status', 'UP');
      expect(response.body).toHaveProperty('uptime');
    });
  });

  // Test cases for Employee Endpoints
  describe('Employee Target Routes', () => {
    it('should query all baseline entries', async () => {
      const response = await request(app).get('/api/employees');
      expect(response.statusCode).toBe(200);
      expect(Array.isArray(response.body)).toBe(true);
      expect(response.body.length).toBe(2);
    });

    it('should successfully append new employee documents', async () => {
      const testEmployee = { name: 'Vignesh K', role: 'SDE-2', department: 'Platform Systems' };
      const response = await request(app).post('/api/employees').send(testEmployee);
      
      expect(response.statusCode).toBe(201);
      expect(response.body).toHaveProperty('id');
      expect(response.body.name).toBe('Vignesh K');
    });

    it('should block payloads missing mandatory input keys with 400 Bad Request', async () => {
      const faultyPayload = { name: 'Incomplete Dev' };
      const response = await request(app).post('/api/employees').send(faultyPayload);
      
      expect(response.statusCode).toBe(400);
      expect(response.body).toHaveProperty('error');
    });
  });

  // Test case for Performance API
  describe('GET /api/performance-test', () => {
    it('should check latency performance responses profile', async () => {
      const response = await request(app).get('/api/performance-test');
      expect(response.statusCode).toBe(200);
      expect(response.body).toHaveProperty('calculatedLatency');
    });
  });
});