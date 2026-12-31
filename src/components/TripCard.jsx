import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { Link } from 'react-router-dom'
import TripImage from './TripImage.jsx'
import Modal from './Modal.jsx'
import { deleteTrip } from '../features/tripsSlice.js'
import { useToast } from '../context/ToastContext.jsx'

const action = 'cursor-pointer underline-offset-4 transition hover:underline active:opacity-60'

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
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-teal/25 bg-white shadow-sm transition hover:border-teal hover:shadow-lg dark:bg-white/10">
  <Link to={`/trip/${trip.id}`} className="block overflow-hidden">
    <TripImage src={trip.coverImage} alt={trip.title} className="aspect-4/3 w-full transition duration-700 group-hover:scale-105" />
  </Link>

  <div className="flex flex-1 flex-col p-4">
    <div className="flex justify-between gap-3">
      <h3 className="font-head text-xl">{trip.title}</h3>
      <span className="shrink-0" aria-label={`Rated ${trip.rating} out of 5`}>★ {trip.rating}.0</span>
    </div>
    <p className="opacity-70">{trip.place}, {trip.country} · {trip.category}</p>
    <p className="text-sm opacity-70">{formatDate(trip.startDate)} to {formatDate(trip.endDate)}</p>

    <div className="mt-auto pt-4">
      <div className="flex gap-5 border-t border-teal/20 pt-3 text-sm font-semibold">
        <Link to={`/trip/${trip.id}`} className={`${action} text-teal dark:text-marigold`}>View</Link>
        <Link to={`/edit/${trip.id}`} className={action}>Edit</Link>
        <button onClick={() => setConfirming(true)} className={`${action} ml-auto text-red-600 dark:text-red-300`}>Delete</button>
      </div>
    </div>
  </div>

  {confirming && (
    <Modal message={`Delete "${trip.title}"?`} onConfirm={handleDelete} onCancel={() => setConfirming(false)} />
  )}
</article>
  )
}