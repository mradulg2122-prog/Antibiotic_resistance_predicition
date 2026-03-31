import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import LandingPage from './pages/LandingPage'
import PredictionPage from './pages/PredictionPage'

export default function App() {
  return (
    <div className="min-h-screen" style={{ background: '#0f172a' }}>
      <Navbar />
      <Routes>
        <Route path="/"         element={<LandingPage />} />
        <Route path="/predict"  element={<PredictionPage />} />
      </Routes>
    </div>
  )
}
