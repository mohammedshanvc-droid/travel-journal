import { useParams, Link } from 'react-router-dom'

export default function TripDetails({ list }) {
  const { id } = useParams()
  const trip = list.find(t => t.id === id)

  return (
    <main>
      {trip ? <h1>{trip.title}, {trip.place}</h1> : <p>Trip not found</p>}
      <Link to="/">Back</Link>
    </main>
  )
}