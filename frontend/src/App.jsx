import React, { useState, useEffect, useCallback } from 'react'
import Header from './components/Header'
import RequestPanel from './components/RequestPanel'
import MetricsDashboard from './components/MetricsDashboard'
import BenchmarkPanel from './components/BenchmarkPanel'
import ActivityLog from './components/ActivityLog'
import LatencyChart from './components/LatencyChart'

export default function App() {
  const [logs, setLogs] = useState([])
  const [durations, setDurations] = useState([])

  const pushLog = useCallback((msg) => {
    setLogs((s) => [{ ts: Date.now(), text: msg }, ...s].slice(0, 200))
  }, [])

  const pushDuration = useCallback((d) => {
    setDurations((s) => {
      const next = [{ ts: Date.now(), value: Math.round(d) }, ...s].slice(0, 20)
      return next
    })
  }, [])

  useEffect(() => {
    pushLog('Dashboard ready')
  }, [pushLog])

  return (
    <div className="app-root">
      <Header />
      <div className="container">
        <div className="left">
          <RequestPanel pushLog={pushLog} pushDuration={pushDuration} />
          <BenchmarkPanel pushLog={pushLog} />
        </div>
        <div className="right">
          <MetricsDashboard pushLog={pushLog} />
          <LatencyChart data={durations} />
        </div>
      </div>
      <ActivityLog logs={logs} />
    </div>
  )
}
