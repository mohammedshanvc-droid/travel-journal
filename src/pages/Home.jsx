import { useState } from 'react'
import { useSelector } from 'react-redux'
import Hero from '../components/Hero.jsx'
import TripCard from '../components/TripCard.jsx'
import Timeline from '../components/Timeline.jsx'
import SearchBar from '../components/SearchBar.jsx'
import CategoryFilter from '../components/CategoryFilter.jsx'
import TripRow from '../components/TripRow.jsx'
const button = 'cursor-pointer rounded-full border border-teal/40 px-5 py-2 transition hover:bg-teal/10 active:scale-95'

export default function Home() {
  const trips = useSelector((state) => state.trips)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [view, setView] = useState('grid')

  const query = search.trim().toLowerCase()
  const results = trips.filter(
    (t) =>
      (t.title.toLowerCase().includes(query) || t.place.toLowerCase().includes(query)) &&
      (category === 'All' || t.category === category)
  )

  const clear = () => {
    setSearch('')
    setCategory('All')
  }

  const stats = [
    ['Trips', trips.length],
    ['Places', new Set(trips.map((t) => t.place.toLowerCase())).size],
    ['Countries', new Set(trips.map((t) => t.country.toLowerCase())).size],
  ]

  return (
    <>
      <Hero />

      <dl className="motion-safe:animate-rise relative z-10 mx-4 -mt-4 grid grid-cols-3 divide-x divide-teal/20 rounded-2xl bg-white py-5 text-center shadow-xl md:mx-24 dark:bg-ink">
        {stats.map(([label, value]) => (
          <div key={label} className="flex flex-col-reverse">
            <dt className="text-sm opacity-70">{label}</dt>
            <dd className="font-head text-3xl text-teal dark:text-marigold">{value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-16 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="font-head text-4xl">My trips</h2>
          <p className="opacity-70">Your places, photos and stories.</p>
        </div>
        <button onClick={() => setView(view === 'grid' ? 'timeline' : 'grid')} className={button}>
          {view === 'grid' ? 'Timeline view' : 'Grid view'}
        </button>
      </div>

      <div className="motion-safe:animate-rise mt-6 space-y-4 rounded-2xl bg-white p-4 shadow-sm dark:bg-white/10">
        <div className="flex flex-wrap items-end gap-3">
          <SearchBar value={search} onChange={setSearch} />
          <button onClick={clear} className={button}>Clear</button>
        </div>
        <CategoryFilter value={category} onChange={setCategory} />
      </div>

      {trips.length === 0 ? (
        <p className="mt-12 text-center">No trips yet. Add your first one.</p>
      ) : results.length === 0 ? (
        <p className="mt-12 text-center">No trips match. Try another search or press Clear.</p>
      ) : view === 'grid' ? (
        <div>
          <p className="mt-8 text-sm font-semibold text-teal dark:text-marigold">
            Showing {results.length} of {trips.length} trips
          </p>
          <div className="mt-4 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
  {results.map((trip, i) => (
    <div key={trip.id} className="motion-safe:animate-rise" style={{ animationDelay: `${i * 80}ms` }}>
      <TripCard trip={trip} />
    </div>
  ))}
</div>
        </div>
      ) : (
        <Timeline trips={results} />
      )}

      <footer className="mt-20 border-t border-teal/20 py-8 text-center text-sm opacity-70">
        🌿 Safar Diaries. Made with React.
      </footer>
    </>
  )
}