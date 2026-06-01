// Gateway (API Gateway) - forwards /process* to Service A
const express = require('express');
const axios = require('axios');

const app = express();
const PORT = 3000;

// Simple CORS middleware to allow requests from the frontend
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  if (req.method === 'OPTIONS') return res.sendStatus(204);
  next();
});

async function forward(path, res, label) {
  console.log(`Gateway: incoming ${label} request`);
  try {
    const response = await axios.get(`http://localhost:3001/${path}`, { timeout: 20000 });
    console.log(`Gateway: ${label} sending response back to client`);
    res.json(response.data);
  } catch (err) {
    console.error(`Gateway: error forwarding ${label}:`, err.message);
    res.status(502).json({ status: 'error', error: err.message });
  }
}

app.get('/process', async (req, res) => forward('process', res, '/process'));
app.get('/process-fast', async (req, res) => forward('process-fast', res, '/process-fast'));
app.get('/process-medium', async (req, res) => forward('process-medium', res, '/process-medium'));
app.get('/process-slow', async (req, res) => forward('process-slow', res, '/process-slow'));

// root info to avoid default Express "Cannot GET /"
app.get('/', (req, res) => {
  res.json({
    service: 'gateway',
    endpoints: ['/process', '/process-fast', '/process-medium', '/process-slow', '/metrics (via service-a)'],
  });
});

app.listen(PORT, () => {
  console.log(`Gateway listening on http://localhost:${PORT}`);
});
