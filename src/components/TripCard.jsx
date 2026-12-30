import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { Link } from 'react-router-dom'
import TripImage from './TripImage.jsx'
import Modal from './Modal.jsx'
import { deleteTrip } from '../features/tripsSlice.js'
import { useToast } from '../context/ToastContext.jsx'

const formatDate = (date) =>
  new Date(date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })




const button = 'cursor-pointer rounded-full px-4 py-2 text-center text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-marigold active:scale-95'


export default function TripCard({ trip }) {
  const [confirming, setConfirming] = useState(false)
  const dispatch = useDispatch()
  const showToast = useToast()

  const handleDelete = () => {
    dispatch(deleteTrip(trip.id))
    showToast('Trip deleted')
  }

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-2xl dark:bg-white/10">
      <div className="relative h-72 overflow-hidden">
        <TripImage src={trip.coverImage} alt={trip.title} className="h-full w-full transition duration-500 group-hover:scale-110" />
        <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent" />
        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-sm font-semibold text-ink">{trip.category}</span>
        <span className="absolute right-4 top-4 rounded-full bg-black/60 px-3 py-1 text-sm text-marigold" aria-label={`Rated ${trip.rating} out of 5`}>
          {'★'.repeat(trip.rating)}{'☆'.repeat(5 - trip.rating)}
        </span>
        <div className="absolute inset-x-0 bottom-0 p-5 text-white">
          <h3 className="font-head text-2xl">{trip.title}</h3>
          <p>{trip.place}, {trip.country}</p>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-sm font-semibold text-teal dark:text-marigold">
          {formatDate(trip.startDate)} to {formatDate(trip.endDate)}
        </p>
        <p className="mt-2 line-clamp-2 opacity-80">{trip.story}</p>
        <div className="mt-auto grid grid-cols-3 gap-2 pt-5">
          <Link to={`/trip/${trip.id}`} className={`${button} bg-teal text-white hover:brightness-125`}>View</Link>
          <Link to={`/edit/${trip.id}`} className={`${button} border border-teal hover:bg-teal hover:text-white`}>Edit</Link>
          <button onClick={() => setConfirming(true)} className={`${button} border border-red-600 text-red-600 hover:bg-red-600 hover:text-white dark:text-red-300`}>Delete</button>
        </div>
      </div>

      {confirming && (
        <Modal message={`Delete "${trip.title}"?`} onConfirm={handleDelete} onCancel={() => setConfirming(false)} />
      )}
    </article>
  )
}