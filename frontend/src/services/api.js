import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000/api',
  timeout: 10000,
})

export async function fetchRiskZones() {
  const { data } = await api.get('/risk/zones')
  return data
}

export async function fetchZoneScore(zoneId) {
  const { data } = await api.get(`/risk/score/${zoneId}`)
  return data
}

function isMuğla(lat, lon) {
  return (
    lat >= 36.0 &&
    lat <= 37.5 &&
    lon >= 27.0 &&
    lon <= 29.5
  )
}

export async function fetchWeather(lat, lon) {
  if (!isMuğla(lat, lon)) {
    throw new Error('Sadece Muğla bölgesi destekleniyor')
  }

  const { data } = await api.get(`/weather/${lat}/${lon}`)
  return data
}

export async function triggerAlert(zoneId, score) {
  const { data } = await api.post('/alerts/notify', { zone_id: zoneId, score })
  return data
}

// Phase 2
export async function fetchWaterSources() {
  const { data } = await api.get('/water-sources')
  return data
}

export async function fetchNearestSources(zoneId, limit = 3) {
  const { data } = await api.get(`/routing/nearest/${zoneId}`, { params: { limit } })
  return data
}

export async function fetchRoute(fromLat, fromLon, toLat, toLon) {
  const { data } = await api.get('/routing/route', {
    params: { from_lat: fromLat, from_lon: fromLon, to_lat: toLat, to_lon: toLon },
  })
  return data
}

export async function fetchVehicles() {
  const { data } = await api.get('/vehicles')
  return data
}

export async function assignVehicle(vehicleId, zoneId) {
  const { data } = await api.post(`/vehicles/${vehicleId}/assign`, { zone_id: zoneId })
  return data
}

// Phase 3
export async function runFlowSimulation(zoneId, rainMm = null) {
  const { data } = await api.post('/pollution/simulate', {
    zone_id: zoneId,
    ...(rainMm !== null && { rain_mm: rainMm }),
  })
  return data
}

export async function fetchTerrain(zoneId) {
  const { data } = await api.get(`/pollution/terrain/${zoneId}`)
  return data
}
