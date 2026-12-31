import { useEffect, useRef, useState } from 'react'

const videoClass = 'absolute inset-0 h-full w-full object-cover transition-opacity duration-700'

export default function SplashScreen({ onLeave, onDone }) {
  const [second, setSecond] = useState(false)
  const [leaving, setLeaving] = useState(false)
  const secondVideo = useRef(null)

  useEffect(() => {
    const timers = [
      setTimeout(() => {
        setSecond(true)
        secondVideo.current.play()
      }, 1000),
      setTimeout(() => {
        setLeaving(true)
        onLeave(true)
      }, 2200),
      setTimeout(() => onDone(false), 3000),
    ]
    return () => timers.forEach(clearTimeout)
  }, [onLeave, onDone])

  return (
    <div className={`fixed inset-0 z-50 bg-ink transition-opacity duration-700 ease-in-out ${leaving ? 'pointer-events-none opacity-0' : ''}`}>
      <video src="/videos/intro.mp4" autoPlay muted loop playsInline aria-hidden="true" className={videoClass} />
      <video ref={secondVideo} src="/videos/travel.mp4" muted loop playsInline preload="auto" aria-hidden="true" className={`${videoClass} ${second ? 'opacity-100' : 'opacity-0'}`} />
      <div className="absolute inset-0 grid place-content-center bg-black/40 px-4 text-center text-white">
        <p className="font-head text-5xl motion-safe:animate-rise md:text-7xl">Safar Diaries</p>
        <p className="mt-3 tracking-widest motion-safe:animate-rise" style={{ animationDelay: '200ms' }}>
          Every trip has a story
        </p>
      </div>
    </div>
  )
}