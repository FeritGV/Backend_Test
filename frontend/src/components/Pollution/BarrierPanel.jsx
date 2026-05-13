import { usePollution } from '../../context/PollutionContext'

const PRIORITY_STYLES = {
  high:   { color: '#ef4444', bg: '#7f1d1d', label: 'Yüksek' },
  medium: { color: '#f97316', bg: '#7c2d12', label: 'Orta' },
  low:    { color: '#22c55e', bg: '#14532d', label: 'Düşük' },
}

export default function BarrierPanel() {
  const { simulation } = usePollution()
  const barriers = simulation?.barrier_points ?? []

  if (!simulation) return null
  if (!barriers.length) return (
    <div style={styles.empty}>Risk düşük — bariyer gerekmemektedir.</div>
  )

  return (
    <div style={styles.panel}>
      <h3 style={styles.title}>Bariyer Önerileri</h3>
      {barriers.map((b, i) => {
        const p = PRIORITY_STYLES[b.priority] || PRIORITY_STYLES.low
        return (
          <div key={i} style={styles.item}>
            <div style={{ ...styles.dot, background: p.color }} />
            <div style={styles.info}>
              <span style={styles.reason}>{b.reason}</span>
              <span style={styles.coords}>
                {b.lat.toFixed(4)}, {b.lon.toFixed(4)}
              </span>
            </div>
            <span style={{ ...styles.badge, background: p.bg, color: p.color }}>
              {p.label}
            </span>
          </div>
        )
      })}
    </div>
  )
}

const styles = {
  panel: { padding: '0 16px 16px' },
  title: { fontSize: 12, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 10 },
  empty: { padding: '0 16px 12px', fontSize: 12, color: '#475569' },
  item: { display: 'flex', alignItems: 'center', gap: 10, background: '#1e2235', borderRadius: 8, padding: '10px 12px', marginBottom: 6 },
  dot: { width: 10, height: 10, borderRadius: '50%', flexShrink: 0 },
  info: { flex: 1, display: 'flex', flexDirection: 'column', gap: 2 },
  reason: { fontSize: 13, fontWeight: 600 },
  coords: { fontSize: 10, color: '#64748b', fontFamily: 'monospace' },
  badge: { borderRadius: 4, padding: '2px 8px', fontSize: 11, fontWeight: 700, flexShrink: 0 },
}
