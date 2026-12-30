import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Home from './pages/Home.jsx'
import AddTrip from './pages/AddTrip.jsx'
import TripDetails from './pages/TripDetails.jsx'
import EditTrip from './pages/EditTrip.jsx'
import NotFound from './pages/NotFound.jsx'
import { useState } from 'react'
import SplashScreen from './components/SplashScreen.jsx'
export default function App() {
  const [showSplash, setShowSplash] = useState(true)
  return (
    <div className="min-h-screen bg-mist font-body text-ink dark:bg-ink dark:text-mist">
      {showSplash && (
        <SplashScreen onDone={(done) => {
          setShowSplash(false)
        }} />
      )}
      <Navbar />
      {showSplash && <SplashScreen onDone={setShowSplash} />}
      <main className="mx-auto max-w-6xl p-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/add" element={<AddTrip />} />
          <Route path="/trip/:id" element={<TripDetails />} />
          <Route path="/edit/:id" element={<EditTrip />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  )
}