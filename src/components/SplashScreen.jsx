import { useEffect, useState } from 'react'

const panel = 'absolute inset-x-0 h-1/2 bg-black/45 backdrop-blur-md transition-transform duration-1000 ease-in-out motion-reduce:transition-none'

export default function SplashScreen({ onDone }) {
  const [loading, setLoading] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const timers = [
        setTimeout(() => setLoading(true), 100),
        setTimeout(() => setOpen(true), 2200),
        setTimeout(() => onDone(false), 3200),
    ]
    return () => timers.forEach(clearTimeout)
  }, [onDone])

  return (
    <div className={`fixed inset-0 z-50 overflow-hidden ${open ? 'pointer-events-none' : ''}`}>
      <div className={`${panel} top-0 ${open ? '-translate-y-full' : ''}`} />
      <div className={`${panel} bottom-0 ${open ? 'translate-y-full' : ''}`} />

      <div className={`absolute inset-0 grid place-content-center justify-items-center px-4 text-center text-white drop-shadow-lg transition duration-500 ${open ? 'scale-110 opacity-0' : ''}`}>
        <span className="text-5xl motion-safe:animate-bounce" aria-hidden="true">🌿</span>
        <p className="mt-4 font-head text-5xl motion-safe:animate-rise md:text-7xl">Safar Diaries</p>
        <p className="mt-3 tracking-widest opacity-80 motion-safe:animate-rise" style={{ animationDelay: '300ms' }}>
          Every trip has a story
        </p>
        <div className="mt-8 h-1 w-48 overflow-hidden rounded-full bg-white/25">
          <div className={`h-full rounded-full bg-white transition-all duration-2000 ease-out ${loading ? 'w-full' : 'w-0'}`} />
        </div>
      </div>
    </div>
  )
}