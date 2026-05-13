import { createContext, useContext, useEffect, useReducer } from 'react'
import { fetchRiskZones } from '../services/api'

const RiskContext = createContext(null)

const initialState = {
  zones: [],
  selectedZone: null,
  loading: false,
  error: null,
  lastUpdated: null,
}

function riskReducer(state, action) {
  switch (action.type) {
    case 'FETCH_START':
      return { ...state, loading: true, error: null }
    case 'FETCH_SUCCESS':
      return { ...state, loading: false, zones: action.payload, lastUpdated: new Date() }
    case 'FETCH_ERROR':
      return { ...state, loading: false, error: action.payload }
    case 'SELECT_ZONE':
      return { ...state, selectedZone: action.payload }
    default:
      return state
  }
}

export function RiskProvider({ children }) {
  const [state, dispatch] = useReducer(riskReducer, initialState)

  const loadZones = async () => {
    dispatch({ type: 'FETCH_START' })
    try {
      const data = await fetchRiskZones()
      dispatch({ type: 'FETCH_SUCCESS', payload: data })
    } catch (err) {
      dispatch({ type: 'FETCH_ERROR', payload: err.message })
    }
  }

  useEffect(() => {
    loadZones()
    // Her 5 dakikada bir güncelle
    const interval = setInterval(loadZones, 5 * 60 * 1000)
    return () => clearInterval(interval)
  }, [])

  return (
    <RiskContext.Provider value={{ ...state, dispatch, reload: loadZones }}>
      {children}
    </RiskContext.Provider>
  )
}

export function useRisk() {
  const ctx = useContext(RiskContext)
  if (!ctx) throw new Error('useRisk must be used within RiskProvider')
  return ctx
}
