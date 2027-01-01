import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import TripImage from './TripImage.jsx'

const places = [
  { name: 'Taj Mahal', state: 'Uttar Pradesh', image: '/images/taj-mahal.jpg' },
  { name: 'Kashmir', state: 'Jammu and Kashmir', image: '/images/kashmir.jpg' },
  { name: 'Kerala Backwaters', state: 'Kerala', image: '/images/kerala.jpg' },
  { name: 'Hawa Mahal', state: 'Jaipur, Rajasthan', image: '/images/jaipur.jpg' },
  { name: 'Pangong Lake', state: 'Ladakh', image: '/images/ladakh.jpg' },
]

export default function Hero() {
  const [index, setIndex] = useState(0)
  const startX = useRef(null)

  useEffect(() => {
    const timer = setTimeout(() => setIndex((index + 1) % places.length), 4000)
    return () => clearTimeout(timer)
  }, [index])

  const handleDown = (e) => {
    startX.current = e.clientX
  }

  const handleUp = (e) => {
    if (startX.current === null) return
    const distance = e.clientX - startX.current
    startX.current = null
    if (Math.abs(distance) < 50) return
    const step = distance < 0 ? 1 : -1
    setIndex((index + step + places.length) % places.length)
  }

  return (
    <section
      onPointerDown={handleDown}
      onPointerUp={handleUp}
      className="relative touch-pan-y select-none overflow-hidden rounded-3xl text-white"
    >
      <h1 className="sr-only">Safar Diaries</h1>

      <div className="pointer-events-none flex transition-transform duration-1000 ease-in-out" style={{ transform: `translateX(-${index * 100}%)` }}>
        {places.map((place, i) => (
          <div key={place.name} className="relative h-72 w-full shrink-0 overflow-hidden md:h-105">
            <TripImage src={place.image} alt={place.name} className={`h-full w-full transition-transform duration-5000 ${i === index ? 'scale-105' : 'scale-100'}`} />
            <div className="absolute inset-0 flex flex-col justify-end bg-linear-to-t from-black/70 via-transparent to-transparent p-6 pb-10 md:p-10 md:pb-12">
              <div key={i === index ? 'active' : 'idle'} className={i === index ? 'motion-safe:animate-rise' : ''}>
                <h2 className="font-head text-3xl md:text-5xl">{place.name}</h2>
                <p className="mt-1 opacity-90">{place.state}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Link to="/add" className="absolute right-4 top-4 rounded-full border border-white/50 bg-black/30 px-5 py-2 backdrop-blur-sm transition hover:bg-black/50 active:scale-95">
        Add a journey
      </Link>
    </section>
  )
}