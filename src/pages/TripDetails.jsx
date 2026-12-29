import { useSelector } from 'react-redux'
import { Link, useNavigate, useParams } from 'react-router-dom'
import TripImage from '../components/TripImage.jsx'
import Gallery from '../components/Gallery.jsx'

const formatDate = (date) =>
  new Date(date).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })

export default function TripDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const trip = useSelector((state) => state.trips.find((t) => t.id === id))

  if (!trip) {
    return <p>Trip not found. <Link to="/" className="underline">Back to my trips</Link></p>
  }

  return (
    <article>
      <button onClick={() => navigate('/')} className="mb-4 cursor-pointer rounded-full border border-teal px-4 py-1 hover:bg-teal hover:text-white">Back</button>
      <TripImage src={trip.coverImage} alt={trip.title} className="h-[420px] w-full rounded-3xl" />
      <h1 className="mt-6 font-head text-4xl">{trip.title}</h1>
      <p>{trip.place}, {trip.country}</p>
      <p>{formatDate(trip.startDate)} to {formatDate(trip.endDate)}</p>
      <p>Category: {trip.category}</p>
      <p className="text-marigold" aria-label={`Rated ${trip.rating} out of 5`}>
        {'★'.repeat(trip.rating)}{'☆'.repeat(5 - trip.rating)}
      </p>
      <p className="mt-4 max-w-2xl leading-relaxed">{trip.story}</p>
      <h2 className="mt-10 font-head text-2xl">Photo gallery</h2>
      <Gallery key={id} images={trip.gallery} title={trip.title} />
    </article>
  )
}