import { useState } from 'react'
import { usePollution } from '../../context/PollutionContext'
import { useRisk } from '../../context/RiskContext'

export default function SimulationPanel() {
  const { selectedZone } = useRisk()
  const { simulation, loading, simulate } = usePollution()
  const [rainMm, setRainMm] = useState('')

  const handleRun = () => {
    if (!selectedZone) return
    simulate(selectedZone.id, rainMm ? parseFloat(rainMm) : null)
  }

  return (
    <div style={styles.panel}>
      <h3 style={styles.title}>Kirlilik Simülasyonu</h3>

      {!selectedZone ? (
        <div style={styles.hint}>1. Aşama haritasından bir yangın bölgesi seçin</div>
      ) : (
        <>
          <div style={styles.zone}>Bölge: <strong>{selectedZone.name}</strong></div>

          <div style={styles.inputRow}>
            <input
              type="number"
              placeholder="Yağış (mm) — boş bırakın: tahmin kullan"
              value={rainMm}
              onChange={e => setRainMm(e.target.value)}
              style={styles.input}
            />
            <button style={styles.runBtn} onClick={handleRun} disabled={loading}>
              {loading ? '...' : 'Simüle Et'}
            </button>
          </div>
        </>
      )}

      {simulation && <SimulationResult sim={simulation} />}
    </div>
  )
}

function SimulationResult({ sim }) {
  const toxColor = sim.toxicity_score >= 70 ? '#ef4444' : sim.toxicity_score >= 50 ? '#f97316' : '#22c55e'

  return (
    <div style={styles.result}>
      <div style={styles.resultHeader}>
        <span style={{ color: toxColor, fontSize: 28, fontWeight: 800 }}>
          {sim.toxicity_score}
        </span>
        <span style={styles.resultLabel}>/100 kirlilik riski</span>
      </div>

      <div style={styles.resultBar}>
        <div style={{ ...styles.resultFill, width: `${sim.toxicity_score}%`, background: toxColor }} />
      </div>

      <div style={styles.resultMeta}>
        <MetaRow label="Yağış"           value={`${sim.rain_mm} mm`} />
        <MetaRow label="Eğim"            value={`${sim.slope_deg}°`} />
        <MetaRow label="Etkilenen Kaynak" value={sim.target_source || '—'} />
        <MetaRow label="Bariyer Noktası"  value={`${sim.barrier_points?.length || 0} adet`} />
      </div>

      <div style={{ ...styles.recommendation, borderColor: toxColor }}>
        {sim.recommendation}
      </div>
    </div>
  )
}

function MetaRow({ label, value }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, padding: '3px 0' }}>
      <span style={{ color: '#64748b' }}>{label}</span>
      <span style={{ fontWeight: 600 }}>{value}</span>
    </div>
  )
}

const styles = {
  panel: { padding: '0 16px 16px' },
  title: { fontSize: 12, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 10 },
  hint: { fontSize: 13, color: '#475569' },
  zone: { fontSize: 12, color: '#94a3b8', marginBottom: 10 },
  inputRow: { display: 'flex', gap: 8, marginBottom: 4 },
  input: {
    flex: 1, background: '#0f1117', border: '1px solid #2d3148',
    borderRadius: 6, padding: '7px 10px', color: '#e2e8f0', fontSize: 12,
    outline: 'none',
  },
  runBtn: {
    background: '#ea580c', color: '#fff', border: 'none', borderRadius: 6,
    padding: '7px 14px', fontSize: 12, cursor: 'pointer', fontWeight: 700,
    opacity: 1,
  },
  result: { marginTop: 14, background: '#1e2235', borderRadius: 10, padding: 14 },
  resultHeader: { display: 'flex', alignItems: 'baseline', gap: 4, marginBottom: 6 },
  resultLabel: { fontSize: 12, color: '#64748b' },
  resultBar: { background: '#2d3148', borderRadius: 4, height: 6, marginBottom: 12 },
  resultFill: { height: '100%', borderRadius: 4, transition: 'width 0.4s ease' },
  resultMeta: { borderBottom: '1px solid #2d3148', paddingBottom: 10, marginBottom: 10 },
  recommendation: {
    fontSize: 12, lineHeight: 1.6, color: '#cbd5e1',
    background: '#0f1117', borderLeft: '3px solid', borderRadius: 4,
    padding: '8px 10px',
  },
}
