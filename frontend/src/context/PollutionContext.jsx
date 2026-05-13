import { createContext, useContext, useReducer, useCallback } from 'react'
import { runFlowSimulation, fetchTerrain } from '../services/api'

const PollutionContext = createContext(null)

const initialState = {
  simulation:   null,
  terrain:      null,
  loading:      false,
  error:        null,
}

function pollutionReducer(state, action) {
  switch (action.type) {
    case 'FETCH_START':       return { ...state, loading: true, error: null }
    case 'SIMULATION_DONE':   return { ...state, loading: false, simulation: action.payload }
    case 'TERRAIN_DONE':      return { ...state, loading: false, terrain: action.payload }
    case 'CLEAR':             return { ...initialState }
    case 'ERROR':             return { ...state, loading: false, error: action.payload }
    default:                  return state
  }
}

export function PollutionProvider({ children }) {
  const [state, dispatch] = useReducer(pollutionReducer, initialState)

  const simulate = useCallback(async (zoneId, rainMm = null) => {
    dispatch({ type: 'FETCH_START' })
    try {
      const data = await runFlowSimulation(zoneId, rainMm)
      dispatch({ type: 'SIMULATION_DONE', payload: data })
    } catch (e) {
      dispatch({ type: 'ERROR', payload: e.message })
    }
  }, [])

  const loadTerrain = useCallback(async (zoneId) => {
    dispatch({ type: 'FETCH_START' })
    try {
      const data = await fetchTerrain(zoneId)
      dispatch({ type: 'TERRAIN_DONE', payload: data })
    } catch (e) {
      dispatch({ type: 'ERROR', payload: e.message })
    }
  }, [])

  return (
    <PollutionContext.Provider value={{ ...state, simulate, loadTerrain, dispatch }}>
      {children}
    </PollutionContext.Provider>
  )
}

export function usePollution() {
  const ctx = useContext(PollutionContext)
  if (!ctx) throw new Error('usePollution must be used within PollutionProvider')
  return ctx
}
