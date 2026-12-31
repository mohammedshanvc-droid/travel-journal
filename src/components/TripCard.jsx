import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { Link } from 'react-router-dom'
import TripImage from './TripImage.jsx'
import Modal from './Modal.jsx'
import { deleteTrip } from '../features/tripsSlice.js'
import { useToast } from '../context/ToastContext.jsx'

const action = 'cursor-pointer rounded-full px-3 py-1 transition hover:bg-white/25 active:scale-95'

const formatDate = (date) =>
  new Date(date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })

export default function TripCard({ trip }) {
  const [confirming, setConfirming] = useState(false)
  const dispatch = useDispatch()
  const showToast = useToast()

  const handleDelete = () => {
    dispatch(deleteTrip(trip.id))
    showToast('Trip deleted')
  }

  return (
    <article className="group relative aspect-7/10 -rotate-1 overflow-hidden rounded-3xl border-6 border-white text-white shadow-lg transition duration-300 hover:rotate-0 hover:shadow-2xl [:nth-child(even)>&]:rotate-1 [:nth-child(even)>&]:hover:rotate-0">
      <TripImage src={trip.coverImage} alt={trip.title} className="absolute inset-0 h-full w-full transition duration-700 group-hover:scale-110" />
      <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/20 to-transparent" />

      <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-sm font-semibold text-ink">{trip.category}</span>
      <span className="absolute right-3 top-3 rounded-full bg-black/50 px-3 py-1 text-sm" aria-label={`Rated ${trip.rating} out of 5`}>★ {trip.rating}</span>

      <div className="absolute inset-x-0 bottom-0 p-4">
        <Link to={`/trip/${trip.id}`}>
          <h3 className="font-head text-2xl hover:underline">{trip.title}</h3>
        </Link>
        <p>{trip.place}, {trip.country}</p>
        <p className="text-xs opacity-80">{formatDate(trip.startDate)} to {formatDate(trip.endDate)}</p>
        <div className="mt-3 flex justify-between border-t border-white/30 pt-2 text-sm font-semibold">
          <Link to={`/trip/${trip.id}`} className={action}>View</Link>
          <Link to={`/edit/${trip.id}`} className={action}>Edit</Link>
          <button onClick={() => setConfirming(true)} className={`${action} text-red-300`}>Delete</button>
        </div>
      </div>

      {confirming && (
        <Modal message={`Delete "${trip.title}"?`} onConfirm={handleDelete} onCancel={() => setConfirming(false)} />
      )}
    </article>
  )
}