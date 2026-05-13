import { useRisk } from '../../context/RiskContext'
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
import { getRiskLevel } from '../Map/RiskLayer'

export default function MetricsPanel() {
  const { zones, loading } = useRisk()

  if (loading) return <div style={styles.loading}>Veriler yükleniyor...</div>

  const distribution = [
    { label: 'Düşük',  count: zones.filter(z => z.score < 40).length,  color: '#22c55e' },
    { label: 'Orta',   count: zones.filter(z => z.score >= 40 && z.score < 70).length, color: '#f59e0b' },
    { label: 'Yüksek', count: zones.filter(z => z.score >= 70 && z.score < 90).length, color: '#ef4444' },
    { label: 'Kritik', count: zones.filter(z => z.score >= 90).length, color: '#7c3aed' },
  ]

  const avgScore = zones.length
    ? Math.round(zones.reduce((s, z) => s + z.score, 0) / zones.length)
    : 0

  return (
    <div style={styles.panel}>
      <h3 style={styles.title}>Bölge Özeti</h3>

      <div style={styles.statRow}>
        <Stat label="Toplam Bölge" value={zones.length} />
        <Stat label="Ort. Risk" value={avgScore} suffix="/100" />
        <Stat label="Kritik" value={distribution[3].count} color="#7c3aed" />
      </div>

      <div style={styles.distRow}>
        {distribution.map(d => (
          <div key={d.label} style={styles.distItem}>
            <span style={{ ...styles.distDot, background: d.color }} />
            <span style={styles.distLabel}>{d.label}</span>
            <span style={styles.distCount}>{d.count}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function Stat({ label, value, suffix = '', color }) {
  return (
    <div style={styles.stat}>
      <span style={{ ...styles.statValue, ...(color ? { color } : {}) }}>{value}{suffix}</span>
      <span style={styles.statLabel}>{label}</span>
    </div>
  )
}

const styles = {
  panel: { padding: '0 16px 16px' },
  title: { fontSize: 13, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 12 },
  loading: { padding: 20, color: '#64748b', fontSize: 13 },
  statRow: { display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8, marginBottom: 16 },
  stat: { background: '#1e2235', borderRadius: 8, padding: '12px 8px', textAlign: 'center' },
  statValue: { display: 'block', fontSize: 22, fontWeight: 700 },
  statLabel: { display: 'block', fontSize: 11, color: '#64748b', marginTop: 2 },
  distRow: { display: 'flex', flexDirection: 'column', gap: 6 },
  distItem: { display: 'flex', alignItems: 'center', gap: 8, fontSize: 13 },
  distDot: { width: 10, height: 10, borderRadius: '50%', flexShrink: 0 },
  distLabel: { flex: 1, color: '#94a3b8' },
  distCount: { fontWeight: 600 },
}
