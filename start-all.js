// start-all.js
// Simple helper to start gateway, service-a and service-b concurrently
const { spawn } = require('child_process');

const services = [
  { name: 'gateway', path: './gateway/index.js' },
  { name: 'service-a', path: './service-a/index.js' },
  { name: 'service-b', path: './service-b/index.js' },
];

const children = [];

services.forEach((s) => {
  const child = spawn(process.execPath, [s.path], { stdio: ['ignore', 'pipe', 'pipe'] });
  children.push(child);

  child.stdout.on('data', (data) => {
    process.stdout.write(`[${s.name}] ${data}`);
  });

  child.stderr.on('data', (data) => {
    process.stderr.write(`[${s.name}][ERR] ${data}`);
  });

  child.on('exit', (code, signal) => {
    console.log(`[${s.name}] exited with code=${code} signal=${signal}`);
  });
});

function shutdown() {
  console.log('Shutting down children...');
  children.forEach((c) => {
    try { c.kill(); } catch (e) {}
  });
  process.exit(0);
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
