import { useEffect } from 'react'
import { useRouting } from '../../context/RoutingContext'

export default function RouteLayer({ map }) {
  const { activeRoute } = useRouting()

  useEffect(() => {
    if (!map) return

    const onLoad = () => {
      if (!activeRoute) {
        if (map.getLayer('active-route')) map.removeLayer('active-route')
        if (map.getSource('active-route')) map.removeSource('active-route')
        return
      }

      const geojson = {
        type: 'Feature',
        geometry: activeRoute.geometry,
      }

      if (map.getSource('active-route')) {
        map.getSource('active-route').setData(geojson)
      } else {
        map.addSource('active-route', { type: 'geojson', data: geojson })
        map.addLayer({
          id: 'active-route',
          type: 'line',
          source: 'active-route',
          layout: { 'line-join': 'round', 'line-cap': 'round' },
          paint: {
            'line-color': '#3b82f6',
            'line-width': 4,
            'line-dasharray': [2, 1],
          },
        })
      }
    }

    if (map.isStyleLoaded()) onLoad()
    else map.on('load', onLoad)
  }, [map, activeRoute])

  return null
}
