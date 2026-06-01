import React, { useState, useEffect } from 'react'
import axios from 'axios'

const METRICS_URL = 'http://localhost:3001/metrics'

function MetricCard({ label, value }) {
  return (
    <div className="metric-card">
      <div className="metric-label">{label}</div>
      <div className="metric-value">{value}</div>
    </div>
  )
}

export default function MetricsDashboard({ pushLog }) {
  const [metrics, setMetrics] = useState({ avgLatency: 0, minLatency: 0, maxLatency: 0, totalRequests: 0 })

  async function fetchMetrics() {
    try {
      const resp = await axios.get(METRICS_URL)
      setMetrics(resp.data)
      pushLog('Metrics updated')
    } catch (err) {
      pushLog('Failed to fetch metrics: ' + err.message)
    }
  }

  useEffect(() => {
    fetchMetrics()
    const id = setInterval(fetchMetrics, 2000)
    return () => clearInterval(id)
  }, [])

  return (
    <div className="panel">
      <h3>Metrics</h3>
      <div className="metrics-grid">
        <MetricCard label="Average Latency (ms)" value={metrics.avgLatency} />
        <MetricCard label="Min Latency (ms)" value={metrics.minLatency} />
        <MetricCard label="Max Latency (ms)" value={metrics.maxLatency} />
        <MetricCard label="Total Requests" value={metrics.totalRequests} />
      </div>
    </div>
  )
}
