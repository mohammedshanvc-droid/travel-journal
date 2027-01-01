import { useEffect, useState } from 'react'

const name = 'Safar Diaries'
const route = 'M10 60 C60 0, 100 90, 140 45 S200 10, 225 25'

const styles = `
@keyframes splash-draw { from { stroke-dashoffset: 1; } }
@keyframes splash-flip { from { opacity: 0; transform: translateY(40px) rotateX(-90deg); filter: blur(8px); } }
@keyframes splash-ring { from { opacity: .6; transform: scale(.3); } to { opacity: 0; transform: scale(1.6); } }
@keyframes splash-line { from { opacity: 0; transform: scaleX(0); } }
@keyframes splash-spread { from { opacity: 0; letter-spacing: .05em; } }
@media (prefers-reduced-motion: no-preference) {
  .splash-draw { animation: splash-draw 1.5s .1s ease-in-out backwards; }
  .splash-flip { animation: splash-flip .7s cubic-bezier(.2,1.4,.4,1) backwards; }
  .splash-ring { animation: splash-ring 2.4s ease-out infinite backwards; }
  .splash-line { animation: splash-line .8s .9s ease-out backwards; }
  .splash-spread { animation: splash-spread 1s 1s ease-out backwards; }
}
`

export default function SplashScreen({ onLeave, onDone }) {
  const [leaving, setLeaving] = useState(false)

  useEffect(() => {
    const timers = [
      setTimeout(() => {
        setLeaving(true)
        onLeave(true)
      }, 2300),
      setTimeout(() => onDone(false), 3300),
    ]
    return () => timers.forEach(clearTimeout)
  }, [onLeave, onDone])

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-mist px-4 text-center transition-all duration-1000 ease-in-out motion-reduce:transition-none dark:bg-ink ${leaving ? 'pointer-events-none' : ''}`}
      style={{ clipPath: leaving ? 'circle(0% at 50% 50%)' : 'circle(150% at 50% 50%)' }}
    >
      <style>{styles}</style>

      {[0, 0.8, 1.6].map((delay) => (
        <span key={delay} className="splash-ring absolute size-96 rounded-full border border-teal/40 opacity-0" style={{ animationDelay: `${delay}s` }} />
      ))}

      <div className={`relative flex flex-col items-center transition duration-700 ${leaving ? 'scale-125 opacity-0' : ''}`}>
        <svg viewBox="0 0 240 80" className="mb-6 w-60 overflow-visible text-teal sm:w-72 md:w-80 dark:text-marigold" aria-hidden="true">
          <circle cx="10" cy="60" r="4" fill="currentColor" />
          <path d={route} pathLength="1" strokeDasharray="1" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" className="splash-draw" />
          <polygon points="12,0 -9,-9 -4,0 -9,9" fill="currentColor" opacity="0" className="motion-reduce:hidden">
            <set attributeName="opacity" to="1" begin="0.1s" />
            <animateMotion path={route} begin="0.1s" dur="1.5s" rotate="auto" fill="freeze" calcMode="spline" keyPoints="0;1" keyTimes="0;1" keySplines="0.42 0 0.58 1" />
          </polygon>
        </svg>

        <h1 aria-label={name} className="font-head text-4xl text-teal sm:text-5xl md:text-7xl dark:text-mist" style={{ perspective: '600px' }}>
          {name.split('').map((letter, i) => (
            <span key={i} aria-hidden="true" className="splash-flip inline-block whitespace-pre" style={{ animationDelay: `${0.3 + i * 0.06}s` }}>
              {letter}
            </span>
          ))}
        </h1>

        <div className="splash-line my-6 h-px w-32 bg-teal" />

        <p className="splash-spread text-xs font-semibold tracking-[0.35em] text-teal uppercase sm:text-sm dark:text-marigold">
          Every trip has a story
        </p>
      </div>
    </div>
  )
}