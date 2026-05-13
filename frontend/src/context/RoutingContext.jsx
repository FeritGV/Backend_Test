import { createContext, useContext, useReducer, useCallback } from 'react'
import { fetchWaterSources, fetchNearestSources, fetchRoute } from '../services/api'

const RoutingContext = createContext(null)

const initialState = {
  waterSources:    [],
  nearestSources:  [],
  activeRoute:     null,
  selectedSource:  null,
  loading:         false,
  error:           null,
}

function routingReducer(state, action) {
  switch (action.type) {
    case 'FETCH_START':      return { ...state, loading: true, error: null }
    case 'SOURCES_LOADED':   return { ...state, loading: false, waterSources: action.payload }
    case 'NEAREST_LOADED':   return { ...state, loading: false, nearestSources: action.payload }
    case 'ROUTE_LOADED':     return { ...state, loading: false, activeRoute: action.payload }
    case 'SELECT_SOURCE':    return { ...state, selectedSource: action.payload }
    case 'CLEAR_ROUTE':      return { ...state, activeRoute: null, nearestSources: [] }
    case 'ERROR':            return { ...state, loading: false, error: action.payload }
    default:                 return state
  }
}

export function RoutingProvider({ children }) {
  const [state, dispatch] = useReducer(routingReducer, initialState)

  const loadWaterSources = useCallback(async () => {
    dispatch({ type: 'FETCH_START' })
    try {
      const data = await fetchWaterSources()
      dispatch({ type: 'SOURCES_LOADED', payload: data })
    } catch (e) {
      dispatch({ type: 'ERROR', payload: e.message })
    }
  }, [])

  const loadNearest = useCallback(async (zoneId) => {
    dispatch({ type: 'FETCH_START' })
    try {
      const data = await fetchNearestSources(zoneId)
      dispatch({ type: 'NEAREST_LOADED', payload: data })
    } catch (e) {
      dispatch({ type: 'ERROR', payload: e.message })
    }
  }, [])

  const loadRoute = useCallback(async (fromLat, fromLon, toLat, toLon) => {
    dispatch({ type: 'FETCH_START' })
    try {
      const data = await fetchRoute(fromLat, fromLon, toLat, toLon)
      dispatch({ type: 'ROUTE_LOADED', payload: data })
    } catch (e) {
      dispatch({ type: 'ERROR', payload: e.message })
    }
  }, [])

  return (
    <RoutingContext.Provider value={{ ...state, loadWaterSources, loadNearest, loadRoute, dispatch }}>
      {children}
    </RoutingContext.Provider>
  )
}

export function useRouting() {
  const ctx = useContext(RoutingContext)
  if (!ctx) throw new Error('useRouting must be used within RoutingProvider')
  return ctx
}
