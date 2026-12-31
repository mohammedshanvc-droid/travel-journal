import TripImage from './TripImage.jsx'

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

export default function PopularPlaces() {
  return (
    <section className="mt-20">
      <h2 className="font-head text-4xl">Popular places in India</h2>
      <div className="mt-6 grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-5">
        {places.map(([key, name, line]) => (
          <figure key={key} className="rounded-md bg-white p-3 pb-4 text-center text-ink shadow-md transition odd:-rotate-1 even:rotate-1 hover:rotate-0 hover:shadow-xl">
            <TripImage src={`/images/popular/${key}.jpg`} alt={name} className="aspect-4/5 w-full" />
            <figcaption className="mt-3">
              <p className="font-head text-xl">{name}</p>
              <p className="text-sm opacity-70">{line}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}