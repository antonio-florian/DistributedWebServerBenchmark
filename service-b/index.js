// Service B (Data Service)
// Provides multiple endpoints with different simulated latencies
const express = require('express');

const app = express();
const PORT = 3002;

// Simple CORS middleware to allow requests from the frontend
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  if (req.method === 'OPTIONS') return res.sendStatus(204);
  next();
});

function logAndRespond(reqName, delayMs, res, payload) {
  console.log(`Service B: ${reqName} received`);
  return new Promise((resolve) => {
    setTimeout(() => {
      res.json(payload);
      console.log(`Service B: ${reqName} response sent (delay ${delayMs}ms)`);
      resolve();
    }, delayMs);
  });
}

// no delay
app.get('/data-fast', async (req, res) => {
  await logAndRespond('/data-fast', 0, res, { message: 'ok' });
});

// medium delay 50ms
app.get('/data-medium', async (req, res) => {
  await logAndRespond('/data-medium', 50, res, { message: 'ok' });
});

// slow delay 150ms
app.get('/data-slow', async (req, res) => {
  await logAndRespond('/data-slow', 150, res, { message: 'ok' });
});

// legacy /data kept as medium behavior for compatibility
app.get('/data', async (req, res) => {
  await logAndRespond('/data', 100, res, { message: 'ok' });
});

app.listen(PORT, () => {
  console.log(`Service B listening on http://localhost:${PORT}`);
});

// root info to avoid default Express "Cannot GET /"
app.get('/', (req, res) => {
  res.json({
    service: 'service-b',
    endpoints: ['/data', '/data-fast', '/data-medium', '/data-slow'],
  });
});
