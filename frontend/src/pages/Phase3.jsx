import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import mapboxgl from 'mapbox-gl'
import { RiskProvider } from '../context/RiskContext'
import { PollutionProvider, usePollution } from '../context/PollutionContext'
import { useRisk } from '../context/RiskContext'
import PollutionFlowLayer from '../components/Map/PollutionFlowLayer'
import TerrainCard from '../components/Pollution/TerrainCard'
import SimulationPanel from '../components/Pollution/SimulationPanel'
import BarrierPanel from '../components/Pollution/BarrierPanel'

mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_TOKEN

function Phase3Inner() {
  const mapContainer = useRef(null)
  const mapRef       = useRef(null)
  const navigate     = useNavigate()
  const { simulation, loadTerrain } = usePollution()
  const { selectedZone } = useRisk()

  useEffect(() => {
    if (mapRef.current) return
    mapRef.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: 'mapbox://styles/mapbox/satellite-streets-v12',   // uydu görünüm
      center: [32.8597, 39.9334],
      zoom: 11,
    })
    mapRef.current.addControl(new mapboxgl.NavigationControl(), 'top-right')
  }, [])

  // Seçili bölge değişince arazi verisini çek
  useEffect(() => {
    if (selectedZone?.id) loadTerrain(selectedZone.id)
  }, [selectedZone?.id])

  // Simülasyon hazırsa haritayı akış çizgisine sığdır
  useEffect(() => {
    if (!mapRef.current || !simulation?.flow_path) return
    const coords = simulation.flow_path.coordinates
    if (!coords?.length) return
    const bounds = coords.reduce(
      (b, c) => b.extend(c),
      new mapboxgl.LngLatBounds(coords[0], coords[0]),
    )
    mapRef.current.fitBounds(bounds, { padding: 100, duration: 900 })
  }, [simulation])

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div style={styles.header}>
          <h1 style={styles.title}>Ekosistem Koruma</h1>
          <span style={styles.phase}>Aşama 3 — Kirlilik Simülasyonu</span>
        </div>

        <div style={styles.nav}>
          <button style={styles.navBtn} onClick={() => navigate('/')}>← Aşama 1</button>
          <button style={styles.navBtn} onClick={() => navigate('/phase-2')}>← Aşama 2</button>
        </div>

        <TerrainCard />

        <div style={styles.divider} />
        <SimulationPanel />

        <div style={styles.divider} />
        <BarrierPanel />
      </aside>

      <main className="map-container">
        <div ref={mapContainer} style={{ width: '100%', height: '100%' }} />
        <PollutionFlowLayer map={mapRef.current} />
      </main>
    </div>
  )
}

export default function Phase3() {
  return (
    <RiskProvider>
      <PollutionProvider>
        <Phase3Inner />
      </PollutionProvider>
    </RiskProvider>
  )
}

const styles = {
  header:  { padding: '20px 16px 12px', borderBottom: '1px solid #2d3148' },
  title:   { fontSize: 17, fontWeight: 700, marginBottom: 4 },
  phase:   { fontSize: 12, color: '#64748b' },
  nav:     { display: 'flex', gap: 8, padding: '10px 16px' },
  navBtn:  {
    flex: 1, background: '#1e2235', color: '#94a3b8', border: '1px solid #2d3148',
    borderRadius: 6, padding: '6px 0', fontSize: 11, cursor: 'pointer', fontWeight: 600,
  },
  divider: { height: 1, background: '#2d3148', margin: '4px 0' },
}
