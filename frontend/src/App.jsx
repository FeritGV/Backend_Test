import { Routes, Route } from 'react-router-dom'
import { RiskProvider } from './context/RiskContext'
import Phase1 from './pages/Phase1'
import Phase2 from './pages/Phase2'
import Phase3 from './pages/Phase3'

export default function App() {
  return (
    <RiskProvider>
      <Routes>
        <Route path="/"        element={<Phase1 />} />
        <Route path="/phase-2" element={<Phase2 />} />
        <Route path="/phase-3" element={<Phase3 />} />
      </Routes>
    </RiskProvider>
  )
}
