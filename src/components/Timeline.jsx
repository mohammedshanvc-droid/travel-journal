import TripCard from './TripCard.jsx'

export default function Timeline({ trips }) {
  const sorted = [...trips].sort((a, b) => a.startDate.localeCompare(b.startDate))

  return (
    <ol className="mt-6 ml-2 border-l-4 border-teal">
      {sorted.map((trip) => (
        <li key={trip.id} className="relative pb-8 pl-6">
          <span className="absolute -left-[10px] top-2 size-4 rounded-full bg-marigold" />
          <div className="max-w-md">
            <TripCard trip={trip} />
          </div>
        </li>
      ))}
    </ol>
  )
}
