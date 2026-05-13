import { useRisk } from '../../context/RiskContext'
import { getRiskLevel } from '../Map/RiskLayer'

export default function RiskScoreCard() {
  const { selectedZone, zones } = useRisk()
  const zone = selectedZone || (zones.length ? zones[0] : null)

  if (!zone) return <div style={styles.empty}>Haritadan bir bölge seçin</div>

  const risk = getRiskLevel(zone.score)

  return (
    <div style={{ ...styles.card, borderColor: risk.color }}>
      <div style={styles.header}>
        <span style={styles.zoneName}>{zone.name}</span>
        <span style={{ ...styles.badge, background: risk.bg, color: risk.color }}>
          {risk.label}
        </span>
      </div>

      <div style={styles.scoreRow}>
        <span style={{ ...styles.score, color: risk.color }}>{zone.score}</span>
        <span style={styles.scoreLabel}>/100</span>
      </div>

      <div style={styles.scoreBar}>
        <div style={{ ...styles.scoreFill, width: `${zone.score}%`, background: risk.color }} />
      </div>

      <div style={styles.meta}>
        <MetaItem label="Sıcaklık" value={`${zone.temperature}°C`} />
        <MetaItem label="Nem" value={`%${zone.humidity}`} />
        <MetaItem label="Metan" value={`${zone.methane} ppm`} />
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
  card: {
    background: '#1e2235',
    border: '1px solid',
    borderRadius: 12,
    padding: '20px',
    margin: '16px',
  },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  zoneName: { fontWeight: 600, fontSize: 15 },
  badge: { borderRadius: 6, padding: '2px 10px', fontSize: 12, fontWeight: 700 },
  scoreRow: { display: 'flex', alignItems: 'baseline', gap: 4, marginBottom: 8 },
  score: { fontSize: 48, fontWeight: 800, lineHeight: 1 },
  scoreLabel: { color: '#64748b', fontSize: 18 },
  scoreBar: { background: '#2d3148', borderRadius: 4, height: 6, marginBottom: 16 },
  scoreFill: { height: '100%', borderRadius: 4, transition: 'width 0.4s ease' },
  meta: { display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 },
  metaItem: { display: 'flex', flexDirection: 'column', gap: 2 },
  metaLabel: { fontSize: 11, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em' },
  metaValue: { fontSize: 14, fontWeight: 600 },
  empty: { padding: 20, color: '#64748b', textAlign: 'center', fontSize: 14 },
}
