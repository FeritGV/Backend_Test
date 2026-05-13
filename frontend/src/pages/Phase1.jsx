import { useNavigate } from 'react-router-dom'
import RiskMap from '../components/Map/RiskMap'
import RiskScoreCard from '../components/Dashboard/RiskScoreCard'
import MetricsPanel from '../components/Dashboard/MetricsPanel'
import AlertBanner from '../components/Alerts/AlertBanner'
import { useRisk } from '../context/RiskContext'

export default function Phase1() {
  const { lastUpdated, reload } = useRisk()
  const navigate = useNavigate()

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div style={styles.sidebarHeader}>
          <h1 style={styles.appTitle}>Yangın Risk Sistemi</h1>
          <span style={styles.phase}>Aşama 1 — Risk Analizi</span>
        </div>

        <AlertBanner />
        <RiskScoreCard />
        <MetricsPanel />

        <div style={styles.footer}>
          {lastUpdated && (
            <span style={styles.updated}>
              Son güncelleme: {lastUpdated.toLocaleTimeString('tr-TR')}
            </span>
          )}
          <button style={styles.refreshBtn} onClick={reload}>
            Yenile
          </button>
          <button style={styles.nextBtn} onClick={() => navigate('/phase-2')}>
            Aşama 2 →
          </button>
        </div>
      </aside>

      <main className="map-container">
        <RiskMap />
      </main>
    </div>
  )
}

const styles = {
  sidebarHeader: {
    padding: '20px 16px 16px',
    borderBottom: '1px solid #2d3148',
  },
  appTitle: { fontSize: 17, fontWeight: 700, marginBottom: 4 },
  phase: { fontSize: 12, color: '#64748b' },
  footer: {
    marginTop: 'auto',
    padding: '12px 16px',
    borderTop: '1px solid #2d3148',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  updated: { fontSize: 11, color: '#475569' },
  refreshBtn: {
    background: '#2563eb',
    color: '#fff',
    border: 'none',
    borderRadius: 6,
    padding: '6px 14px',
    fontSize: 12,
    cursor: 'pointer',
    fontWeight: 600,
  },
  nextBtn: {
    background: '#7c3aed',
    color: '#fff',
    border: 'none',
    borderRadius: 6,
    padding: '6px 14px',
    fontSize: 12,
    cursor: 'pointer',
    fontWeight: 600,
  },
}
