import React, { useState } from 'react'
import axios from 'axios'

const GATEWAY = 'http://localhost:3000'

function ResultCard({ result }) {
  if (!result) return null
  return (
    <div className={`card result ${result.error ? 'error' : 'success'}`}>
      <div className="row"><strong>Status:</strong> {result.error ? 'Error' : 'OK'}</div>
      <div className="row"><strong>Duration:</strong> {result.duration} ms</div>
      <div className="row small"><strong>Data:</strong> {JSON.stringify(result.data)}</div>
    </div>
  )
}

export default function RequestPanel({ pushLog, pushDuration }) {
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)

  async function send(path, label) {
    setLoading(true)
    setResult(null)
    const start = Date.now()
    try {
      const resp = await axios.get(`${GATEWAY}/${path}`)
      const duration = Date.now() - start
      const resObj = { duration, data: resp.data }
      setResult(resObj)
      pushLog(`${label} request completed in ${duration}ms`)
      pushDuration(duration)
    } catch (err) {
      const duration = Date.now() - start
      setResult({ error: true, duration, data: err.message })
      pushLog(`${label} request failed: ${err.message}`)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="panel">
      <h3>Request Testing</h3>
      <div className="btn-row">
        <button className="btn" onClick={() => send('process-fast', 'Fast')} disabled={loading}>Fast Request</button>
        <button className="btn" onClick={() => send('process-medium', 'Medium')} disabled={loading}>Medium Request</button>
        <button className="btn" onClick={() => send('process-slow', 'Slow')} disabled={loading}>Slow Request</button>
      </div>
      <ResultCard result={result} />
    </div>
  )
}
