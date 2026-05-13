import { useEffect, useState } from 'react'
import { fetchVehicles, assignVehicle } from '../../services/api'
import { useRisk } from '../../context/RiskContext'

const STATUS_LABELS = { available: 'Müsait', en_route: 'Yolda', on_site: 'Bölgede' }
const STATUS_COLORS = { available: '#22c55e', en_route: '#f59e0b', on_site: '#ef4444' }
const TYPE_ICONS    = { truck: '🚒', aircraft: '🚁', tanker: '🚛' }

export default function VehicleList() {
  const { selectedZone } = useRisk()
  const [vehicles, setVehicles] = useState([])
  const [loading, setLoading]   = useState(false)

  const load = async () => {
    setLoading(true)
    try { setVehicles(await fetchVehicles()) } finally { setLoading(false) }
  }

  useEffect(() => { load() }, [])

  const handleAssign = async (vehicleId) => {
    if (!selectedZone) return alert('Önce bir yangın bölgesi seçin')
    await assignVehicle(vehicleId, selectedZone.id)
    load()
  }

  if (loading) return <div style={styles.empty}>Araçlar yükleniyor...</div>

  return (
    <div style={styles.panel}>
      <h3 style={styles.title}>Araç Filosu</h3>
      {vehicles.map(v => (
        <div key={v.id} style={styles.row}>
          <span style={styles.typeIcon}>{TYPE_ICONS[v.type] || '🚒'}</span>
          <div style={styles.info}>
            <span style={styles.name}>{v.name}</span>
            <span style={{ ...styles.status, color: STATUS_COLORS[v.status] }}>
              {STATUS_LABELS[v.status]}
            </span>
          </div>
          <div style={styles.cap}>{v.capacity_l.toLocaleString()} L</div>
          {v.status === 'available' && (
            <button style={styles.assignBtn} onClick={() => handleAssign(v.id)}>
              Görevlendir
            </button>
          )}
        </div>
      ))}
    </div>
  )
}

const styles = {
  panel: { padding: '0 16px 16px' },
  title: { fontSize: 13, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 10 },
  empty: { padding: '8px 16px', color: '#475569', fontSize: 13 },
  row: { display: 'flex', alignItems: 'center', gap: 8, padding: '8px 10px', background: '#1e2235', borderRadius: 8, marginBottom: 6 },
  typeIcon: { fontSize: 18, flexShrink: 0 },
  info: { flex: 1, display: 'flex', flexDirection: 'column', gap: 1 },
  name: { fontSize: 13, fontWeight: 600 },
  status: { fontSize: 11, fontWeight: 600 },
  cap: { fontSize: 11, color: '#64748b', flexShrink: 0 },
  assignBtn: { background: '#7c3aed', color: '#fff', border: 'none', borderRadius: 6, padding: '4px 10px', fontSize: 11, cursor: 'pointer', fontWeight: 600 },
}
