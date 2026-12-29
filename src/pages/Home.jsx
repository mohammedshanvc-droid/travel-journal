import TripCard from '../components/TripCard.jsx'

export default function Home({ list, onDelete }) {
  return (
    <main>
      <h1>Travel Journal</h1>
      {list.map(trip => (
        <TripCard key={trip.id} trip={trip} onDelete={onDelete} />
      ))}
    </main>
  )
}