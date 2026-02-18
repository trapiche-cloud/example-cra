import { useState } from 'react'

export default function App() {
  const [count, setCount] = useState(0)

  return (
    <div style={styles.container}>
      <h1 style={styles.label}>Create React App on Trapiche</h1>
      <div style={styles.count}>{count}</div>
      <div style={styles.buttons}>
        <button style={styles.dec} onClick={() => setCount(count - 1)}>−</button>
        <button style={styles.inc} onClick={() => setCount(count + 1)}>+</button>
      </div>
      <span style={styles.badge}>client-side counter</span>
    </div>
  )
}

const styles = {
  container: {
    fontFamily: 'system-ui, sans-serif',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '100vh',
    background: '#0f0f0f',
    color: '#fff',
    gap: '2rem',
    margin: 0,
  },
  label: { fontSize: '1.25rem', opacity: 0.5, letterSpacing: '0.05em', textTransform: 'uppercase' },
  count: { fontSize: '6rem', fontWeight: 700, lineHeight: 1 },
  buttons: { display: 'flex', gap: '1rem' },
  dec: { padding: '0.75rem 2rem', fontSize: '1.25rem', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 600, background: '#333', color: '#fff' },
  inc: { padding: '0.75rem 2rem', fontSize: '1.25rem', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 600, background: '#6366f1', color: '#fff' },
  badge: { fontSize: '0.75rem', opacity: 0.35 },
}
