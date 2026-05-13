import { useRouting } from '../../context/RoutingContext'
import { SOURCE_ICONS } from '../Map/WaterSourceLayer'

export default function WaterSourceCard() {
  const { selectedSource, loadRoute, dispatch } = useRouting()

  if (!selectedSource) return (
    <div style={styles.empty}>Haritadan bir su kaynağı seçin</div>
  )

  const s = selectedSource
  const fillColor = s.fill_rate >= 70 ? '#3b82f6' : s.fill_rate >= 30 ? '#f59e0b' : '#ef4444'

  return (
    <div style={styles.card}>
      <div style={styles.header}>
        <span style={styles.icon}>{SOURCE_ICONS[s.type] || '💧'}</span>
        <div>
          <div style={styles.name}>{s.name}</div>
          <div style={styles.type}>{typeLabel(s.type)}</div>
        </div>
        <button style={styles.closeBtn} onClick={() => dispatch({ type: 'SELECT_SOURCE', payload: null })}>
          ✕
        </button>
      </div>

      <div style={styles.fillRow}>
        <span style={{ color: fillColor, fontWeight: 700, fontSize: 22 }}>
          %{s.fill_rate}
        </span>
        <span style={styles.fillLabel}>doluluk</span>
      </div>

      <div style={styles.bar}>
        <div style={{ ...styles.barFill, width: `${s.fill_rate}%`, background: fillColor }} />
      </div>

      <div style={styles.meta}>
        <MetaItem label="Kapasite" value={`${(s.capacity_m3 / 1000).toFixed(0)} bin m³`} />
        <MetaItem label="Mevcut"   value={`${(s.current_m3 / 1000).toFixed(0)} bin m³`} />
      </div>
    </div>
  )
}

function MetaItem({ label, value }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      <span style={{ fontSize: 11, color: '#64748b', textTransform: 'uppercase' }}>{label}</span>
      <span style={{ fontSize: 13, fontWeight: 600 }}>{value}</span>
    </div>
  )
}

function typeLabel(t) {
  return { dam: 'Baraj', pond: 'Gölet', reservoir: 'Rezervuar', tank: 'Depo' }[t] || t
}

const styles = {
  card: { background: '#1e2235', border: '1px solid #3b82f6', borderRadius: 12, padding: 16, margin: '0 16px 12px' },
  header: { display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 },
  icon: { fontSize: 24 },
  name: { fontWeight: 600, fontSize: 14 },
  type: { fontSize: 11, color: '#64748b' },
  closeBtn: { marginLeft: 'auto', background: 'none', border: 'none', color: '#64748b', cursor: 'pointer', fontSize: 14 },
  fillRow: { display: 'flex', alignItems: 'baseline', gap: 6, marginBottom: 6 },
  fillLabel: { fontSize: 12, color: '#64748b' },
  bar: { background: '#2d3148', borderRadius: 4, height: 6, marginBottom: 12 },
  barFill: { height: '100%', borderRadius: 4, transition: 'width 0.4s ease' },
  meta: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 },
  empty: { padding: '12px 16px', color: '#475569', fontSize: 13 },
}
