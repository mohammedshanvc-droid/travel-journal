import { useSelector } from 'react-redux'
import { Link, useNavigate, useParams } from 'react-router-dom'
import TripImage from '../components/TripImage.jsx'
import Gallery from '../components/Gallery.jsx'

const formatDate = (date) =>
  new Date(date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })

const button = 'cursor-pointer rounded-full border border-teal/40 px-5 py-2 transition hover:bg-teal/10 active:scale-95'
const card = 'rounded-3xl bg-white p-6 shadow-sm dark:bg-white/10'

export default function TripDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const trip = useSelector((state) => state.trips.find((t) => t.id === id))

  if (!trip) {
    return (
      <div className="py-20 text-center">
        <h1 className="font-head text-3xl">Trip not found</h1>
        <Link to="/" className="mt-4 inline-block underline">Back to my trips</Link>
      </div>
    )
  }

  const days = (new Date(trip.endDate) - new Date(trip.startDate)) / 86400000 + 1
  const info = [
    ['Start', formatDate(trip.startDate)],
    ['End', formatDate(trip.endDate)],
    ['Duration', `${days} ${days === 1 ? 'day' : 'days'}`],
    ['Category', trip.category],
  ]

  return (
    <article>
      <div className="mb-4 flex justify-between">
        <button onClick={() => navigate('/')} className={button}>← Back</button>
        <Link to={`/edit/${trip.id}`} className={button}>Edit trip</Link>
      </div>

      <header className="relative overflow-hidden rounded-3xl text-white">
        <TripImage src={trip.coverImage} alt={trip.title} className="h-[420px] w-full md:h-[540px]" />
        <div className="absolute inset-0 flex flex-col justify-end bg-linear-to-t from-black/80 via-black/10 to-transparent p-6 md:p-10">
          <p className="text-marigold" aria-label={`Rated ${trip.rating} out of 5`}>
            {'★'.repeat(trip.rating)}{'☆'.repeat(5 - trip.rating)}
          </p>
          <h1 className="font-head text-4xl md:text-6xl">{trip.title}</h1>
          <p className="mt-2 text-lg">📍 {trip.place}, {trip.country}</p>
        </div>
      </header>

      <dl className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
        {info.map(([label, value]) => (
          <div key={label} className={card}>
            <dt className="text-sm opacity-70">{label}</dt>
            <dd className="font-semibold text-teal dark:text-marigold">{value}</dd>
          </div>
        ))}
      </dl>

      <section className={`${card} mt-6 md:p-10`}>
        <h2 className="font-head text-2xl">The story</h2>
        <p className="mt-3 max-w-3xl text-lg leading-relaxed whitespace-pre-line">{trip.story}</p>
      </section>

      <h2 className="mt-10 font-head text-2xl">Photo gallery</h2>
      <Gallery key={id} images={trip.gallery} title={trip.title} />
    </article>
  )
}