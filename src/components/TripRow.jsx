import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { Link } from 'react-router-dom'
import TripImage from './TripImage.jsx'
import Modal from './Modal.jsx'
import { deleteTrip } from '../features/tripsSlice.js'
import { useToast } from '../context/ToastContext.jsx'

const button = 'cursor-pointer rounded-full border px-5 py-2 text-sm font-semibold transition active:scale-95'

const formatDate = (date) =>
  new Date(date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })

export default function TripRow({ trip, reverse }) {
  const [confirming, setConfirming] = useState(false)
  const dispatch = useDispatch()
  const showToast = useToast()

  const handleDelete = () => {
    dispatch(deleteTrip(trip.id))
    showToast('Trip deleted')
  }

  return (
    <article className={`group flex flex-col overflow-hidden rounded-3xl bg-white shadow-md transition hover:shadow-2xl dark:bg-white/10 ${reverse ? 'md:flex-row-reverse' : 'md:flex-row'}`}>
      <div className="relative h-64 overflow-hidden md:h-96 md:w-3/5">
        <TripImage src={trip.coverImage} alt={trip.title} className="h-full w-full transition duration-700 group-hover:scale-105" />
      </div>

      <div className="flex flex-col justify-center p-6 md:w-2/5 md:p-10">
        <p className="text-sm font-semibold tracking-widest text-teal uppercase dark:text-marigold">{trip.category}</p>
        <h3 className="mt-2 font-head text-3xl">{trip.title}</h3>
        <p className="mt-1">{trip.place}, {trip.country}</p>
        <p className="text-sm opacity-70">{formatDate(trip.startDate)} to {formatDate(trip.endDate)}</p>
        <p className="mt-2 text-amber-500" aria-label={`Rated ${trip.rating} out of 5`}>
          {'★'.repeat(trip.rating)}{'☆'.repeat(5 - trip.rating)}
        </p>
        <p className="mt-3 line-clamp-3 opacity-80">{trip.story}</p>
        <div className="mt-6 flex flex-wrap gap-2">
          <Link to={`/trip/${trip.id}`} className={`${button} border-teal bg-teal text-white hover:brightness-125`}>View</Link>
          <Link to={`/edit/${trip.id}`} className={`${button} border-teal hover:bg-teal/10`}>Edit</Link>
          <button onClick={() => setConfirming(true)} className={`${button} border-red-600 text-red-600 hover:bg-red-600 hover:text-white`}>Delete</button>
        </div>
      </div>

      {confirming && (
        <Modal message={`Delete "${trip.title}"?`} onConfirm={handleDelete} onCancel={() => setConfirming(false)} />
      )}
    </article>
  )
}