// Lightweight smoke test: fetch /metrics from Service A and print results
const http = require('http');

const DEFAULT_HOST = 'localhost';
const DEFAULT_PORT = 3001; // Service A
const PATH = '/metrics';

const host = process.env.SMOKE_HOST || DEFAULT_HOST;
const port = process.env.SMOKE_PORT ? Number(process.env.SMOKE_PORT) : DEFAULT_PORT;

function fetchMetrics(host, port, path, timeout = 5000) {
  const options = { hostname: host, port, path, method: 'GET', timeout };
  return new Promise((resolve, reject) => {
    const req = http.request(options, (res) => {
      let data = '';
      res.setEncoding('utf8');
      res.on('data', (chunk) => (data += chunk));
      res.on('end', () => {
        try {
          const json = JSON.parse(data);
          resolve({ statusCode: res.statusCode, body: json });
        } catch (e) {
          reject(new Error('invalid JSON response'));
        }
      });
    });
    req.on('error', (err) => reject(err));
    req.on('timeout', () => {
      req.destroy(new Error('request timeout'));
    });
    req.end();
  });
}

(async () => {
  console.log(`Smoke test: fetching http://${host}:${port}${PATH}`);
  try {
    const { statusCode, body } = await fetchMetrics(host, port, PATH);
    if (statusCode !== 200) {
      console.error(`Unexpected status: ${statusCode}`);
      console.error(body);
      process.exitCode = 2;
      return;
    }

    const { avgLatency = 0, minLatency = 0, maxLatency = 0, totalRequests = 0 } = body;
    console.log('--- Metrics ---');
    console.log(`avgLatency: ${avgLatency} ms`);
    console.log(`minLatency: ${minLatency} ms`);
    console.log(`maxLatency: ${maxLatency} ms`);
    console.log(`totalRequests: ${totalRequests}`);
    console.log('Smoke test: OK');
  } catch (err) {
    console.error('Smoke test failed:', err.message || err);
    process.exitCode = 1;
  }
})();
