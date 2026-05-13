import { useEffect } from 'react'
import { useRouting } from '../../context/RoutingContext'
import { useRisk } from '../../context/RiskContext'

export default function RoutingPanel() {
  const { selectedZone } = useRisk()
  const { nearestSources, loading, loadNearest, loadRoute, dispatch } = useRouting()

  useEffect(() => {
    if (selectedZone?.id) loadNearest(selectedZone.id)
    else dispatch({ type: 'CLEAR_ROUTE' })
  }, [selectedZone?.id])

  if (!selectedZone) return (
    <div style={styles.empty}>1. Aşama haritasından bir yangın bölgesi seçin</div>
  )

  if (loading) return <div style={styles.empty}>En yakın su kaynakları hesaplanıyor...</div>

  return (
    <div style={styles.panel}>
      <h3 style={styles.title}>En Yakın Su Kaynakları</h3>
      <p style={styles.zone}>Bölge: <strong>{selectedZone.name}</strong></p>

      {nearestSources.length === 0 && (
        <div style={styles.empty}>Su kaynağı bulunamadı</div>
      )}

      {nearestSources.map((item, i) => (
        <div key={item.source.id} style={styles.item}>
          <div style={styles.rank}>{i + 1}</div>
          <div style={styles.info}>
            <div style={styles.sourceName}>{item.source.name}</div>
            <div style={styles.sourceMeta}>
              %{item.source.fill_rate} dolu &nbsp;·&nbsp; {item.distance_km} km &nbsp;·&nbsp; ~{item.duration_min} dk
            </div>
          </div>
          <button
            style={styles.routeBtn}
            onClick={() => loadRoute(
              selectedZone.lat, selectedZone.lon,
              item.source.lat,  item.source.lon,
            )}
          >
            Rota
          </button>
        </div>
      ))}
    </div>
  )
}

const styles = {
  panel: { padding: '0 16px 16px' },
  title: { fontSize: 13, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 6 },
  zone: { fontSize: 12, color: '#94a3b8', marginBottom: 12 },
  empty: { padding: '8px 16px', color: '#475569', fontSize: 13 },
  item: { display: 'flex', alignItems: 'center', gap: 10, background: '#1e2235', borderRadius: 8, padding: '10px 12px', marginBottom: 8 },
  rank: { width: 24, height: 24, background: '#3b82f6', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700, flexShrink: 0 },
  info: { flex: 1 },
  sourceName: { fontSize: 13, fontWeight: 600, marginBottom: 2 },
  sourceMeta: { fontSize: 11, color: '#64748b' },
  routeBtn: { background: '#1d4ed8', color: '#fff', border: 'none', borderRadius: 6, padding: '5px 12px', fontSize: 12, cursor: 'pointer', fontWeight: 600 },
}
