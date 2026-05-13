import { useRisk } from '../../context/RiskContext'
import { getRiskLevel } from '../Map/RiskLayer'

const ALERT_THRESHOLD = 70

export default function AlertBanner() {
  const { zones } = useRisk()
  const criticalZones = zones.filter(z => z.score >= ALERT_THRESHOLD)

  if (!criticalZones.length) return null

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <span style={styles.icon}>⚠</span>
        <span style={styles.title}>
          {criticalZones.length} bölgede yüksek risk tespit edildi
        </span>
      </div>
      <div style={styles.list}>
        {criticalZones.map(z => {
          const risk = getRiskLevel(z.score)
          return (
            <div key={z.id} style={styles.item}>
              <span style={{ color: risk.color, fontWeight: 700 }}>{z.name}</span>
              <span style={{ ...styles.itemBadge, background: risk.bg, color: risk.color }}>
                {z.score}
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

const styles = {
  container: {
    margin: '16px',
    background: '#2d1515',
    border: '1px solid #7f1d1d',
    borderRadius: 10,
    overflow: 'hidden',
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    padding: '10px 14px',
    background: '#3b1515',
    borderBottom: '1px solid #7f1d1d',
  },
  icon: { fontSize: 16 },
  title: { fontSize: 13, fontWeight: 600, color: '#fca5a5' },
  list: { padding: '8px 14px', display: 'flex', flexDirection: 'column', gap: 6 },
  item: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 13 },
  itemBadge: { borderRadius: 4, padding: '1px 8px', fontSize: 12, fontWeight: 700 },
}
