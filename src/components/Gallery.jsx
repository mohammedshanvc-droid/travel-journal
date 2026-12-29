import { useEffect, useRef, useState } from 'react'
import TripImage from './TripImage.jsx'

const button = 'cursor-pointer rounded-full border border-white px-4 py-2 hover:bg-white hover:text-black'

export default function Gallery({ images, title }) {
  const [index, setIndex] = useState(null)
  const ref = useRef(null)

  useEffect(() => {
    if (index !== null && !ref.current.open) ref.current.showModal()
  }, [index])

  const move = (step) => setIndex((i) => (i + step + images.length) % images.length)

  if (images.length === 0) return <p className="mt-4">No gallery photos yet.</p>

  return (
    <>
      <div className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-3">
        {images.map((src, i) => (
          <button key={src + i} onClick={() => setIndex(i)} className="cursor-pointer overflow-hidden rounded-xl transition hover:opacity-80 active:scale-95">
            <TripImage src={src} alt={`${title} photo ${i + 1}`} className="h-48 w-full" />
          </button>
        ))}
      </div>

      {index !== null && (
        <dialog ref={ref} onClose={() => setIndex(null)} className="m-auto w-full max-w-4xl bg-transparent p-4 text-white backdrop:bg-black/90">
          <TripImage key={images[index]} src={images[index]} alt={`${title} photo ${index + 1}`} className="max-h-[70vh] w-full object-contain!" />
          <div className="mt-4 flex justify-center gap-4">
            <button onClick={() => move(-1)} className={button}>Previous</button>
            <button onClick={() => ref.current.close()} className={button}>Close</button>
            <button onClick={() => move(1)} className={button}>Next</button>
          </div>
        </dialog>
      )}
    </>
  )
}