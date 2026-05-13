import { useEffect } from 'react'
import { useRouting } from '../../context/RoutingContext'

export const SOURCE_ICONS = {
  dam:       '💧',
  pond:      '🌊',
  reservoir: '🏗',
  tank:      '🛢',
}

export default function WaterSourceLayer({ map }) {
  const { waterSources, dispatch } = useRouting()

  useEffect(() => {
    if (!map || !waterSources.length) return

    const onLoad = () => {
      if (map.getSource('water-sources')) {
        map.getSource('water-sources').setData(buildGeoJSON(waterSources))
        return
      }

      map.addSource('water-sources', {
        type: 'geojson',
        data: buildGeoJSON(waterSources),
      })

      map.addLayer({
        id: 'water-sources-circle',
        type: 'circle',
        source: 'water-sources',
        paint: {
          'circle-radius': 10,
          'circle-color': [
            'interpolate', ['linear'], ['get', 'fill_rate'],
            0,   '#ef4444',
            30,  '#f59e0b',
            70,  '#3b82f6',
            100, '#06b6d4',
          ],
          'circle-stroke-width': 2,
          'circle-stroke-color': '#fff',
          'circle-opacity': 0.9,
        },
      })

      map.on('click', 'water-sources-circle', (e) => {
        dispatch({ type: 'SELECT_SOURCE', payload: e.features[0].properties })
      })

      map.on('mouseenter', 'water-sources-circle', () => {
        map.getCanvas().style.cursor = 'pointer'
      })
      map.on('mouseleave', 'water-sources-circle', () => {
        map.getCanvas().style.cursor = ''
      })
    }

    if (map.isStyleLoaded()) onLoad()
    else map.on('load', onLoad)
  }, [map, waterSources])

  return null
}

function buildGeoJSON(sources) {
  return {
    type: 'FeatureCollection',
    features: sources.map((s) => ({
      type: 'Feature',
      geometry: { type: 'Point', coordinates: [s.lon, s.lat] },
      properties: { ...s },
    })),
  }
}
