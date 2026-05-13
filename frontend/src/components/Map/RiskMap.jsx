import { useRef, useEffect } from 'react'
import mapboxgl from 'mapbox-gl'
import { useRisk } from '../../context/RiskContext'
import { RISK_COLORS } from './RiskLayer'

mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_TOKEN

export default function RiskMap() {
  const mapContainer = useRef(null)
  const map = useRef(null)
  const { zones, dispatch } = useRisk()

  useEffect(() => {
    if (map.current) return
    map.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: 'mapbox://styles/mapbox/dark-v11',
      center: [32.8597, 39.9334], // Ankara merkez
      zoom: 10,
    })
    map.current.addControl(new mapboxgl.NavigationControl(), 'top-right')
  }, [])

  useEffect(() => {
    if (!map.current || !zones.length) return
    const m = map.current

    const onLoad = () => {
      if (m.getSource('risk-zones')) {
        m.getSource('risk-zones').setData(buildGeoJSON(zones))
        return
      }

      m.addSource('risk-zones', {
        type: 'geojson',
        data: buildGeoJSON(zones),
      })

      m.addLayer({
        id: 'risk-zones-fill',
        type: 'circle',
        source: 'risk-zones',
        paint: {
          'circle-radius': ['interpolate', ['linear'], ['get', 'score'], 0, 8, 100, 24],
          'circle-color': [
            'interpolate', ['linear'], ['get', 'score'],
            0,   RISK_COLORS.low,
            40,  RISK_COLORS.medium,
            70,  RISK_COLORS.high,
            90,  RISK_COLORS.critical,
          ],
          'circle-opacity': 0.85,
        },
      })

      m.on('click', 'risk-zones-fill', (e) => {
        const zone = e.features[0].properties
        dispatch({ type: 'SELECT_ZONE', payload: zone })
      })

      m.on('mouseenter', 'risk-zones-fill', () => {
        m.getCanvas().style.cursor = 'pointer'
      })
      m.on('mouseleave', 'risk-zones-fill', () => {
        m.getCanvas().style.cursor = ''
      })
    }

    if (m.isStyleLoaded()) onLoad()
    else m.on('load', onLoad)
  }, [zones])

  return <div ref={mapContainer} style={{ width: '100%', height: '100%' }} />
}

function buildGeoJSON(zones) {
  return {
    type: 'FeatureCollection',
    features: zones.map((z) => ({
      type: 'Feature',
      geometry: { type: 'Point', coordinates: [z.lon, z.lat] },
      properties: { ...z },
    })),
  }
}
