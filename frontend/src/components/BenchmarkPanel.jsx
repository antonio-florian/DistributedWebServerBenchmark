import React from 'react'

const SCRIPTS = [
  { id: 'burst', cmd: 'k6 run burst.js', title: 'Burst Test', desc: 'Sudden traffic spike' },
  { id: 'stress', cmd: 'k6 run stress.js', title: 'Stress Test', desc: 'Progressive load increase' },
  { id: 'soak', cmd: 'k6 run soak.js', title: 'Soak Test', desc: 'Long duration stability test' },
]

export default function BenchmarkPanel({ pushLog }) {
  function handleRun(s) {
    pushLog(`${s.title} initiated (simulate)`) 
    // show command to run locally
    alert(`${s.title}\n\nRun this in your terminal:\n${s.cmd}`)
  }

  return (
    <div className="panel">
      <h3>Benchmark Control</h3>
      <div className="bench-grid">
        {SCRIPTS.map((s) => (
          <div className="bench-card" key={s.id}>
            <div className="bench-title">{s.title}</div>
            <div className="bench-desc">{s.desc}</div>
            <div className="bench-cmd">{s.cmd}</div>
            <button className="btn small" onClick={() => handleRun(s)}>Simulate Run</button>
          </div>
        ))}
      </div>
    </div>
  )
}
