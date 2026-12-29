import { Link } from 'react-router-dom'
export default function TripCard({ trip, onDelete }) {
  return (
    <div>
      <h2>{trip.title}</h2>
      <p>{trip.place}</p>
      <Link to={`/trip/${trip.id}`}>View</Link>
      <button onClick={() => onDelete(trip.id)}>Delete</button>
    </div>
  )
}