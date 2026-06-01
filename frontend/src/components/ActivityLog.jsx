import React, { useState } from 'react'

export default function ActivityLog({ logs }) {
  const [collapsed, setCollapsed] = useState(false)

  if (collapsed) {
    return (
      <div className="activity-minimized">
        <button className="expand-btn" onClick={() => setCollapsed(false)}>Show Activity</button>
      </div>
    )
  }

  return (
    <div className="activity-log">
      <div className="log-header">
        <div>Activity</div>
        <div><button className="btn small" onClick={() => setCollapsed(true)}>Hide</button></div>
      </div>
      <div className="log-list">
        {logs.length === 0 && <div className="log-item">No activity yet</div>}
        {logs.map((l) => (
          <div className="log-item" key={l.ts}>{new Date(l.ts).toLocaleTimeString()} — {l.text}</div>
        ))}
      </div>
    </div>
  )
}
