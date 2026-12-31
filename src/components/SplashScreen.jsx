
import { useEffect, useState } from 'react'

const name = 'Safar Diaries'

export default function SplashScreen({ onLeave, onDone }) {
  const [drawing, setDrawing] = useState(false)
  const [leaving, setLeaving] = useState(false)

  useEffect(() => {
    const timers = [
      setTimeout(() => setDrawing(true), 100),
      setTimeout(() => {
        setLeaving(true)
        onLeave(true)
      }, 2000),
      setTimeout(() => onDone(false), 3000),
    ]

    return () => timers.forEach(clearTimeout)
  }, [onLeave, onDone])

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-transparent px-4 transition-all duration-1000 ease-in-out ${
        leaving
          ? 'pointer-events-none -translate-y-full opacity-0'
          : 'translate-y-0 opacity-100'
      }`}
    >
      <div className="flex flex-col items-center text-center">
        <svg
          viewBox="0 0 240 80"
          className="mb-6 w-52 text-emerald-600 sm:w-64 md:w-72"
          aria-hidden="true"
        >
          <circle cx="10" cy="60" r="4" fill="currentColor" />

          <path
            d="M10 60 C60 0, 100 90, 140 45 S200 10, 225 25"
            pathLength="1"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray="1"
            className="transition-all duration-[1500ms] ease-in-out motion-reduce:transition-none"
            style={{
              strokeDashoffset: drawing ? 0 : 1,
            }}
          />
        </svg>

        <h1
          aria-label={name}
          className="font-head text-4xl font-semibold tracking-wide text-emerald-700 sm:text-5xl md:text-7xl"
        >
          {name.split('').map((letter, i) => (
            <span
              key={i}
              aria-hidden="true"
              className="inline-block whitespace-pre motion-safe:animate-rise"
              style={{
                animationDelay: `${200 + i * 40}ms`,
              }}
            >
              {letter}
            </span>
          ))}
        </h1>

        <div
          className={`my-6 h-px bg-emerald-500 transition-all duration-700 ${
            drawing ? 'w-20 opacity-100' : 'w-0 opacity-0'
          }`}
        />

        <p
          className="text-xs font-semibold uppercase tracking-[0.35em] text-emerald-600 sm:text-sm motion-safe:animate-rise"
          style={{
            animationDelay: '700ms',
          }}
        >
          Every trip has a story
        </p>
      </div>
    </div>
  )
}
