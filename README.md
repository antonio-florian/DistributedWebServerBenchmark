# Minimal Distributed System for Performance Evaluation

This workspace contains three independent Node.js services:

- Gateway (port 3000)
- Service A - Processing (port 3001)
- Service B - Data (port 3002)

Run each service from its folder:

1. cd gateway
2. npm install
3. node index.js

Repeat for `service-a` and `service-b`.

Test the full flow:

http://localhost:3000/process

Optional load test with k6 (install k6 separately):

1. Install k6: https://k6.io/docs/getting-started/installation/
2. Run: `k6 run load_test/k6-script.js`

Start all services with npm at the workspace root:

```bash
npm install # run this inside each service folder first (gateway, service-a, service-b)
npm start   # from the project root to launch all three services concurrently
```

Benchmarking with k6

1. Install k6: https://k6.io/docs/getting-started/installation/
2. Start services (see above)
3. Run the benchmark scenarios:

```bash
k6 run benchmark/benchmark.js
```

What the benchmark does:

- Burst test: sudden spike (200 VUs for 10s) hitting `/process-fast` through the Gateway.
- Progressive stress: ramp 0→50→100→200 (20s per stage) hitting `/process-medium`.
- Soak test: 50 VUs for 2 minutes hitting `/process-slow`.

Thresholds configured:

- 95% of requests must be under 500ms
- Error rate must be below 5%

Smoke test

After services are running you can run a lightweight smoke test that fetches `/metrics` from Service A and prints a short report:

```bash
# from project root
npm run smoke
# or target a different host/port:
SMOKE_HOST=localhost SMOKE_PORT=3001 node scripts/smoke.js
```


