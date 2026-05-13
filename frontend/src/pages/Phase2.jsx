import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import mapboxgl from 'mapbox-gl'
import { RoutingProvider } from '../context/RoutingContext'
import { RiskProvider } from '../context/RiskContext'
import WaterSourceLayer from '../components/Map/WaterSourceLayer'
import RouteLayer from '../components/Map/RouteLayer'
import WaterSourceCard from '../components/Dashboard/WaterSourceCard'
import RoutingPanel from '../components/Dashboard/RoutingPanel'
import VehicleList from '../components/Vehicles/VehicleList'
import { useRouting } from '../context/RoutingContext'
import { useRisk } from '../context/RiskContext'

mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_TOKEN

function Phase2Inner() {
  const mapContainer = useRef(null)
  const mapRef       = useRef(null)
  const navigate     = useNavigate()
  const { loadWaterSources } = useRouting()
  const { activeRoute } = useRouting()

  useEffect(() => {
    if (mapRef.current) return
    mapRef.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: 'mapbox://styles/mapbox/dark-v11',
      center: [32.8597, 39.9334],
      zoom: 10,
    })
    mapRef.current.addControl(new mapboxgl.NavigationControl(), 'top-right')
  }, [])

  useEffect(() => { loadWaterSources() }, [])

  // Aktif rota varsa haritayı sığdır
  useEffect(() => {
    if (!mapRef.current || !activeRoute?.geometry) return
    const coords = activeRoute.geometry.coordinates
    const bounds = coords.reduce(
      (b, c) => b.extend(c),
      new mapboxgl.LngLatBounds(coords[0], coords[0]),
    )
    mapRef.current.fitBounds(bounds, { padding: 80, duration: 800 })
  }, [activeRoute])

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div style={styles.header}>
          <h1 style={styles.title}>Müdahale & Lojistik</h1>
          <span style={styles.phase}>Aşama 2 — Aktif Müdahale</span>
        </div>

        <WaterSourceCard />
        <RoutingPanel />

        <div style={styles.divider} />
        <VehicleList />

        <div style={styles.divider} />
        <div style={{ padding: '10px 16px' }}>
          <button
            style={styles.nextBtn}
            onClick={() => navigate('/phase-3')}
          >
            Aşama 3 — Ekosistem Koruma →
          </button>
        </div>
      </aside>

      <main className="map-container">
        <div ref={mapContainer} style={{ width: '100%', height: '100%' }} />
        <WaterSourceLayer map={mapRef.current} />
        <RouteLayer map={mapRef.current} />
      </main>
    </div>
  )
}

export default function Phase2() {
  return (
    <RiskProvider>
      <RoutingProvider>
        <Phase2Inner />
      </RoutingProvider>
    </RiskProvider>
  )
}

const styles = {
  header:  { padding: '20px 16px 16px', borderBottom: '1px solid #2d3148' },
  title:   { fontSize: 17, fontWeight: 700, marginBottom: 4 },
  phase:   { fontSize: 12, color: '#64748b' },
  divider: { height: 1, background: '#2d3148', margin: '8px 0' },
  nextBtn: {
    width: '100%', background: '#ea580c', color: '#fff', border: 'none',
    borderRadius: 6, padding: '8px 0', fontSize: 12, cursor: 'pointer', fontWeight: 700,
  },
}
