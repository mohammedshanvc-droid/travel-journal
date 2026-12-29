import { useState } from 'react'
import TripImage from './TripImage.jsx'

export default function ImageInput({ label, images, onChange, multiple, error }) {
  const [link, setLink] = useState('')

  const add = (urls) => onChange(multiple ? [...images, ...urls] : urls.slice(0, 1))

  const handleFiles = (e) => {
    add([...e.target.files].map((file) => URL.createObjectURL(file)))
    e.target.value = ''
  }

  const addLink = () => {
    if (link.trim()) add([link.trim()])
    setLink('')
  }

  return (
    <fieldset className="min-w-0">
      <legend className="font-semibold">{label}</legend>
      <label className="mt-2 grid h-32 cursor-pointer place-items-center rounded-2xl border-2 border-dashed border-teal/40 text-center transition hover:bg-teal/10 focus-within:ring-4 focus-within:ring-teal/30">
        <span>📷 {multiple ? 'Choose photos' : 'Choose a photo'}</span>
        <input type="file" accept="image/*" multiple={multiple} onChange={handleFiles} className="sr-only" />
      </label>
      <div className="mt-2 flex gap-2">
        <input value={link} onChange={(e) => setLink(e.target.value)} placeholder="Or paste an image link" aria-label={`${label} link`} className="min-w-0 flex-1 rounded-xl border border-teal/30 bg-white px-3 py-2 text-ink" />
        <button type="button" onClick={addLink} className="cursor-pointer rounded-xl border border-teal/40 px-4 transition hover:bg-teal/10">Add</button>
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2">
        {images.map((src, i) => (
          <div key={src + i} className="relative">
            <TripImage src={src} alt={`${label} ${i + 1}`} className="h-24 w-full rounded-xl" />
            <button type="button" onClick={() => onChange(images.filter((_, n) => n !== i))} aria-label={`Remove ${label} ${i + 1}`} className="absolute right-1 top-1 size-7 cursor-pointer rounded-full bg-black/60 text-white hover:bg-red-600">✕</button>
          </div>
        ))}
      </div>
      {error && <p className="mt-1 text-sm text-red-600 dark:text-red-300">{error}</p>}
    </fieldset>
  )
}