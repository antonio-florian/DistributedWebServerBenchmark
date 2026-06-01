# Frontend - Distributed Web Server Benchmark

Simple React + Vite frontend to interact with the benchmark services.

Run locally:

1. cd frontend
2. npm install
3. npm run dev

Open: http://localhost:5173

Notes:
- The UI communicates with the Gateway at `http://localhost:3000` for requests and with `http://localhost:3001/metrics` for metrics.
- Use the Benchmark Control panel to see the `k6` commands to run manually.
