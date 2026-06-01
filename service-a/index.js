// Service A (Processing Service)
// Provides process-fast, process-medium, process-slow and metrics
const express = require('express');
const axios = require('axios');

const app = express();
const PORT = 3001;

// Simple CORS middleware to allow requests from the frontend
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  if (req.method === 'OPTIONS') return res.sendStatus(204);
  next();
});

// in-memory storage for last 1000 durations
const MAX_STORE = 1000;
const durations = [];
let totalRequests = 0;

function storeDuration(d) {
  durations.push(d);
  if (durations.length > MAX_STORE) durations.shift();
  totalRequests += 1;
}

async function callServiceB(path) {
  return axios.get(`http://localhost:3002/${path}`, { timeout: 10000 });
}

async function handleProcess(req, res, type, targetPath) {
  console.log(`Service A: /process-${type} received`);
  const start = Date.now();
  try {
    const resp = await callServiceB(targetPath);
    const duration = Date.now() - start;
    storeDuration(duration);
    console.log(`Service A: /process-${type} duration ${duration}ms`);
    res.json({ type, duration, timestamp: Date.now(), data: resp.data });
  } catch (err) {
    const duration = Date.now() - start;
    storeDuration(duration);
    console.error(`Service A: error in /process-${type}:`, err.message);
    res.status(502).json({ type, duration, timestamp: Date.now(), error: err.message });
  }
}

app.get('/process-fast', (req, res) => handleProcess(req, res, 'fast', 'data-fast'));
app.get('/process-medium', (req, res) => handleProcess(req, res, 'medium', 'data-medium'));
app.get('/process-slow', (req, res) => handleProcess(req, res, 'slow', 'data-slow'));

// keep legacy /process mapping to medium
app.get('/process', (req, res) => handleProcess(req, res, 'medium', 'data-medium'));

// Metrics endpoint
app.get('/metrics', (req, res) => {
  const avg = durations.length ? durations.reduce((a, b) => a + b, 0) / durations.length : 0;
  const min = durations.length ? Math.min(...durations) : 0;
  const max = durations.length ? Math.max(...durations) : 0;
  res.json({ avgLatency: Math.round(avg), minLatency: min, maxLatency: max, totalRequests });
});

// root info to avoid default Express "Cannot GET /"
app.get('/', (req, res) => {
  res.json({
    service: 'service-a',
    endpoints: ['/process', '/process-fast', '/process-medium', '/process-slow', '/metrics'],
  });
});

app.listen(PORT, () => {
  console.log(`Service A listening on http://localhost:${PORT}`);
});
