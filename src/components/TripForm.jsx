import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import ImageInput from './ImageInput.jsx'

const empty = { title: '', place: '', country: '', startDate: '', endDate: '', category: '', coverImage: '', gallery: [], rating: '', story: '' }

const inputClass = 'mt-1 w-full rounded-xl border border-teal/30 bg-white px-4 py-3 text-ink outline-none transition focus:border-teal focus:ring-4 focus:ring-teal/20'
const cardClass = 'grid gap-5 rounded-3xl bg-white p-5 shadow-sm md:grid-cols-2 md:p-8 dark:bg-white/10'

export default function TripForm({ initialTrip = empty, onSubmit, buttonText }) {
  const [form, setForm] = useState(initialTrip)
  const [errors, setErrors] = useState({})
  const navigate = useNavigate()

  const update = (name, value) => setForm((f) => ({ ...f, [name]: value }))
  const handleChange = (e) => update(e.target.name, e.target.value)

  const validate = () => {
    const found = {}
    ;['title', 'place', 'country', 'startDate', 'endDate', 'category', 'coverImage', 'story'].forEach((key) => {
      if (!String(form[key]).trim()) found[key] = 'This field is required'
    })
    if (form.startDate && form.endDate && form.endDate < form.startDate) found.endDate = 'End date is before start date'
    const rating = Number(form.rating)
    if (!Number.isInteger(rating) || rating < 1 || rating > 5) found.rating = 'Enter a rating from 1 to 5'
    return found
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const found = validate()
    setErrors(found)
    if (Object.keys(found).length === 0) {
      onSubmit({ ...form, rating: Number(form.rating) })
      setForm(empty)
    }
  }

  const error = (name) => errors[name] && <span className="mt-1 block text-sm text-red-600 dark:text-red-300">{errors[name]}</span>

  const field = (name, label, type, extra) => (
    <label className="font-semibold">
      {label}
      <input type={type} name={name} value={form[name]} onChange={handleChange} className={inputClass} {...extra} />
      {error(name)}
    </label>
  )

  return (
    <form onSubmit={handleSubmit} noValidate className="mx-auto mt-8 grid max-w-3xl gap-6">
      <div className={cardClass}>
        <h2 className="font-head text-2xl md:col-span-2">Trip details</h2>
        <div className="md:col-span-2">{field('title', 'Title', 'text', { placeholder: 'Sunrise at the Taj Mahal' })}</div>
        {field('place', 'Place', 'text', { placeholder: 'Agra' })}
        {field('country', 'Country', 'text', { placeholder: 'India' })}
        {field('startDate', 'Start date', 'date')}
        {field('endDate', 'End date', 'date')}
        <label className="font-semibold">
          Category
          <select name="category" value={form.category} onChange={handleChange} className={inputClass}>
            <option value="">Choose one</option>
            {['Beach', 'Mountains', 'City', 'Heritage', 'Adventure'].map((c) => <option key={c}>{c}</option>)}
          </select>
          {error('category')}
        </label>
        {field('rating', 'Rating (1 to 5)', 'number', { min: 1, max: 5 })}
      </div>

      <div className={cardClass}>
        <h2 className="font-head text-2xl md:col-span-2">Photos</h2>
        <ImageInput label="Cover photo" images={form.coverImage ? [form.coverImage] : []} onChange={(list) => update('coverImage', list[0] || '')} error={errors.coverImage} />
        <ImageInput label="Gallery photos" images={form.gallery} onChange={(list) => update('gallery', list)} multiple />
      </div>

      <div className={cardClass}>
        <label className="font-semibold md:col-span-2">
          Your story
          <textarea name="story" rows="6" value={form.story} onChange={handleChange} placeholder="What made this trip special?" className={inputClass} />
          {error('story')}
        </label>
      </div>

      <div className="flex justify-end gap-3">
        <button type="button" onClick={() => navigate('/')} className="cursor-pointer rounded-full border border-teal/40 px-6 py-3 transition hover:bg-teal/10 active:scale-95">Cancel</button>
        <button type="submit" className="cursor-pointer rounded-full bg-teal px-8 py-3 font-semibold text-white transition hover:brightness-125 active:scale-95">{buttonText}</button>
      </div>
    </form>
  )
}