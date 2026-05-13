import { useEffect } from 'react'
import { usePollution } from '../../context/PollutionContext'

export default function PollutionFlowLayer({ map }) {
  const { simulation } = usePollution()

  useEffect(() => {
    if (!map) return

    const onLoad = () => {
      // Önceki katmanları temizle
      ['pollution-flow', 'pollution-flow-bg', 'barrier-points'].forEach(id => {
        if (map.getLayer(id)) map.removeLayer(id)
      })
      ;['pollution-flow', 'barrier-points'].forEach(id => {
        if (map.getSource(id)) map.removeSource(id)
      })

      if (!simulation) return

      // Akış çizgisi
      map.addSource('pollution-flow', {
        type: 'geojson',
        data: {
          type: 'FeatureCollection',
          features: [
            {
              type: 'Feature',
              geometry: simulation.flow_path,
              properties: { toxicity: simulation.toxicity_score },
            },
          ],
        },
      })

      map.addLayer({
        id: 'pollution-flow-bg',
        type: 'line',
        source: 'pollution-flow',
        layout: { 'line-join': 'round', 'line-cap': 'round' },
        paint: {
          'line-color': '#f97316',
          'line-width': 6,
          'line-opacity': 0.2,
        },
      })

      map.addLayer({
        id: 'pollution-flow',
        type: 'line',
        source: 'pollution-flow',
        layout: { 'line-join': 'round', 'line-cap': 'round' },
        paint: {
          'line-color': [
            'interpolate', ['linear'], ['get', 'toxicity'],
            0,  '#22c55e',
            50, '#f97316',
            80, '#ef4444',
          ],
          'line-width': 3,
          'line-dasharray': [3, 1.5],
        },
      })

      // Bariyer noktaları
      if (simulation.barrier_points?.length) {
        map.addSource('barrier-points', {
          type: 'geojson',
          data: {
            type: 'FeatureCollection',
            features: simulation.barrier_points.map(b => ({
              type: 'Feature',
              geometry: { type: 'Point', coordinates: [b.lon, b.lat] },
              properties: { priority: b.priority, reason: b.reason },
            })),
          },
        })

        map.addLayer({
          id: 'barrier-points',
          type: 'circle',
          source: 'barrier-points',
          paint: {
            'circle-radius': 10,
            'circle-color': [
              'match', ['get', 'priority'],
              'high',   '#ef4444',
              'medium', '#f97316',
              '#22c55e',
            ],
            'circle-stroke-width': 2,
            'circle-stroke-color': '#fff',
          },
        })
      }
    }

    if (map.isStyleLoaded()) onLoad()
    else map.on('load', onLoad)
  }, [map, simulation])

  return null
}
