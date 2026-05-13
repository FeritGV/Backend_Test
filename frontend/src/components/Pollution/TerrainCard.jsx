import { usePollution } from '../../context/PollutionContext'

const SLOPE_LABELS = {
  flat:     { label: 'Düz',    color: '#22c55e' },
  gentle:   { label: 'Hafif', color: '#84cc16' },
  moderate: { label: 'Orta',  color: '#f59e0b' },
  steep:    { label: 'Dik',   color: '#ef4444' },
}

const ASPECT_DIRS = ['K', 'KD', 'D', 'GD', 'G', 'GB', 'B', 'KB', 'K']

function aspectDir(deg) {
  return ASPECT_DIRS[Math.round(deg / 45) % 8]
}

export default function TerrainCard() {
  const { terrain } = usePollution()

  if (!terrain) return (
    <div style={styles.empty}>Arazi verileri için bir bölge simüle edin</div>
  )

  const slope = SLOPE_LABELS[terrain.slope_class] || SLOPE_LABELS.flat

  return (
    <div style={styles.card}>
      <h3 style={styles.title}>Arazi Analizi</h3>
      <div style={styles.grid}>
        <MetaItem label="Yükseklik"  value={`${terrain.elevation_m} m`} />
        <MetaItem label="Eğim"       value={`${terrain.slope_deg}°`} />
        <MetaItem label="Bakı"       value={aspectDir(terrain.aspect_deg)} />
        <div style={styles.metaItem}>
          <span style={styles.metaLabel}>Sınıf</span>
          <span style={{ fontSize: 13, fontWeight: 700, color: slope.color }}>
            {slope.label}
          </span>
        </div>
      </div>
    </div>
  )
}

function MetaItem({ label, value }) {
  return (
    <div style={styles.metaItem}>
      <span style={styles.metaLabel}>{label}</span>
      <span style={styles.metaValue}>{value}</span>
    </div>
  )
}

const styles = {
  card: { background: '#1e2235', borderRadius: 10, padding: '14px 16px', margin: '0 16px 12px' },
  title: { fontSize: 12, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 12 },
  grid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 },
  metaItem: { display: 'flex', flexDirection: 'column', gap: 2 },
  metaLabel: { fontSize: 11, color: '#64748b' },
  metaValue: { fontSize: 13, fontWeight: 600 },
  empty: { padding: '8px 16px', color: '#475569', fontSize: 13 },
}
