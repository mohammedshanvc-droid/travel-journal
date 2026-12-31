import { useState } from 'react'
import { useSelector } from 'react-redux'
import Hero from '../components/Hero.jsx'
import TripCard from '../components/TripCard.jsx'
import TripImage from '../components/TripImage.jsx'
import Timeline from '../components/Timeline.jsx'
import SearchBar from '../components/SearchBar.jsx'
import CategoryFilter from '../components/CategoryFilter.jsx'

const button = 'cursor-pointer rounded-full border border-teal/40 px-5 py-2 transition hover:bg-teal/10 active:scale-95'
const arrow = 'size-11 cursor-pointer rounded-full border border-teal/40 bg-transparent transition hover:bg-teal/15 active:scale-90 disabled:cursor-default disabled:opacity-30'

const places = [
  ['agra', 'Agra', 'Marble and history'],
  ['jaipur', 'Jaipur', 'Pink city forts'],
  ['kashmir', 'Kashmir', 'Lakes and snow'],
  ['ladakh', 'Ladakh', 'High mountain roads'],
  ['kerala', 'Kerala', 'Backwaters and palms'],
  ['goa', 'Goa', 'Sun and sea'],
  ['varanasi', 'Varanasi', 'Evenings on the Ganga'],
  ['udaipur', 'Udaipur', 'Palaces on water'],
  ['darjeeling', 'Darjeeling', 'Tea and toy trains'],
  ['andaman', 'Andaman', 'Clear blue islands'],
]

export default function Home() {
  const trips = useSelector((state) => state.trips)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [view, setView] = useState('grid')
  const [page, setPage] = useState(0)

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
          <h2 className="font-head text-4xl">My journeys</h2>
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
        <>
          <p className="mt-8 text-sm font-semibold text-teal dark:text-marigold">
            Showing {results.length} of {trips.length} trips
          </p>
          <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {results.map((trip, i) => (
              <div key={trip.id} className="motion-safe:animate-rise" style={{ animationDelay: `${i * 80}ms` }}>
                <TripCard trip={trip} />
              </div>
            ))}
          </div>
        </>
      ) : (
        <Timeline trips={results} />
      )}

      <section className="mt-20">
        <h2 className="font-head text-4xl">Popular places in India</h2>

        <div key={page} className="mt-6 grid grid-cols-2 gap-5 py-3 md:grid-cols-3 lg:grid-cols-5">
          {places.slice(page * 5, page * 5 + 5).map(([key, name, line], i) => (
            <div
              key={key}
              className={page === 1 ? 'motion-safe:animate-from-right' : 'motion-safe:animate-from-left'}
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <figure className={`group relative aspect-7/10 overflow-hidden rounded-3xl border-6 border-white text-white shadow-lg transition-all duration-500 ease-out hover:-translate-y-3 hover:rotate-0 hover:shadow-2xl ${i % 2 === 0 ? '-rotate-1' : 'rotate-1'}`}>
                <TripImage src={`/images/popular/${key}.jpg`} alt={name} className="h-full w-full transition duration-1000 ease-out group-hover:scale-110" />
                <span className="pointer-events-none absolute inset-y-0 left-0 w-1/2 -translate-x-full skew-x-12 bg-linear-to-r from-transparent via-white/30 to-transparent group-hover:translate-x-[300%] group-hover:transition-transform group-hover:duration-1000" />
                <figcaption className="absolute inset-0 flex flex-col justify-end bg-linear-to-t from-black/85 to-transparent p-4">
                  <p className="font-head text-2xl transition duration-500 group-hover:-translate-y-2">{name}</p>
                  <p className="text-sm transition duration-500 group-hover:-translate-y-2">{line}</p>
                </figcaption>
              </figure>
            </div>
          ))}
        </div>

        <div className="mt-6 flex justify-center gap-4">
          <button onClick={() => setPage(0)} disabled={page === 0} aria-label="Previous places" className={arrow}>←</button>
          <button onClick={() => setPage(1)} disabled={page === 1} aria-label="Next places" className={arrow}>→</button>
        </div>
      </section>

      <footer className="mt-20 border-t border-teal/20 py-8 text-center text-sm opacity-70">
        🌿 Safar Diaries. Keep memories.
      </footer>
    </>
  )
}