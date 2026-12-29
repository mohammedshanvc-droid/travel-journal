import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import { trips } from './data/trips'
import Home from './pages/Home.jsx'
import TripDetails from './pages/TripDetails.jsx'

export default function App() {
  const [list, setList] = useState(trips)

  function handleDelete(id) {
    setList(list.filter(trip => trip.id !== id))
  }

  return (
    <Routes>
      <Route path="/" element={<Home list={list} onDelete={handleDelete} />} />
      <Route path="/trip/:id" element={<TripDetails list={list} />} />
      <Route path="*" element={<h1>Page not found</h1>} />
    </Routes>
  )
}