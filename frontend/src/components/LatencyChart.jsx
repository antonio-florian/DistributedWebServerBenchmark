import React from 'react'
import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from 'recharts'

export default function LatencyChart({ data }) {
  const chartData = data.slice().reverse().map((d, i) => ({ name: i + 1, value: d.value }))
  return (
    <div className="panel">
      <h3>Latency (last {Math.min(20, data.length)})</h3>
      <div style={{ width: '100%', height: 220 }}>
        <ResponsiveContainer>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#222" />
            <XAxis dataKey="name" tick={{ fill: '#bbb' }} />
            <YAxis tick={{ fill: '#bbb' }} />
            <Tooltip contentStyle={{ background: '#111', border: '1px solid #333' }} />
            <Line type="monotone" dataKey="value" stroke="#4ade80" strokeWidth={2} dot={{ r: 3 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
