import { useState } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import SplashScreen from './components/SplashScreen.jsx'
import Home from './pages/Home.jsx'
import AddTrip from './pages/AddTrip.jsx'
import TripDetails from './pages/TripDetails.jsx'
import EditTrip from './pages/EditTrip.jsx'
import NotFound from './pages/NotFound.jsx'

export default function App() {
  const { pathname } = useLocation()
  const [showSplash, setShowSplash] = useState(pathname === '/')
  const [entered, setEntered] = useState(pathname !== '/')

  return (
    <div className="min-h-screen bg-mist font-body text-ink dark:bg-ink dark:text-mist">
      {showSplash && <SplashScreen onLeave={setEntered} onDone={setShowSplash} />}
      <div className={`transition-opacity duration-1000 ease-out ${entered ? 'opacity-100' : 'opacity-0'}`}>
        <Navbar />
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
    </div>
  )
}