// Renk sabitleri ve risk seviyesi yardımcıları — RiskMap tarafından içe aktarılır

export const RISK_COLORS = {
  low:      '#22c55e',  // yeşil
  medium:   '#f59e0b',  // sarı
  high:     '#ef4444',  // kırmızı
  critical: '#7c3aed',  // mor
}

export function getRiskLevel(score) {
  if (score < 40) return { label: 'Düşük',    color: RISK_COLORS.low,      bg: '#14532d' }
  if (score < 70) return { label: 'Orta',     color: RISK_COLORS.medium,   bg: '#78350f' }
  if (score < 90) return { label: 'Yüksek',   color: RISK_COLORS.high,     bg: '#7f1d1d' }
  return           { label: 'Kritik',   color: RISK_COLORS.critical, bg: '#3b0764' }
}
