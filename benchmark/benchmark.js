import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  scenarios: {
    burst: {
      executor: 'constant-vus',
      vus: 200,
      duration: '10s',
      exec: 'burstTest',
    },
    progressive: {
      executor: 'ramping-vus',
      startVUs: 0,
      stages: [
        { duration: '20s', target: 50 },
        { duration: '20s', target: 100 },
        { duration: '20s', target: 200 },
      ],
      exec: 'progressiveTest',
    },
    soak: {
      executor: 'constant-vus',
      vus: 50,
      duration: '2m',
      exec: 'soakTest',
    },
  },
  thresholds: {
    http_req_duration: ['p(95)<500'],
    http_req_failed: ['rate<0.05'],
  },
};

const BASE = 'http://localhost:3000';

export function burstTest() {
  const res = http.get(`${BASE}/process-fast`);
  check(res, { 'status 200': (r) => r.status === 200 });
  sleep(0.05);
}

export function progressiveTest() {
  const res = http.get(`${BASE}/process-medium`);
  check(res, { 'status 200': (r) => r.status === 200 });
  sleep(0.1);
}

export function soakTest() {
  const res = http.get(`${BASE}/process-slow`);
  check(res, { 'status 200': (r) => r.status === 200 });
  sleep(0.2);
}

// Optional custom summary output (k6 will also print its own summary)
export function handleSummary(data) {
  // Print a compact summary to the console
  const out = {
    avgReqDur: data.metrics.http_req_duration && data.metrics.http_req_duration.avg,
    maxReqDur: data.metrics.http_req_duration && data.metrics.http_req_duration.max,
    reqsPerSec: data.metrics.iterations && data.metrics.iterations.rate,
    checks: data.metrics.checks,
    failedRequests: data.metrics.http_req_failed && data.metrics.http_req_failed.rate,
  };
  console.log('=== k6 compact summary ===');
  console.log(JSON.stringify(out, null, 2));
  return {};
}
