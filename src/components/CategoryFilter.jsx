const categories = ['All', 'Beach', 'Mountains', 'City', 'Heritage', 'Adventure']

export default function CategoryFilter({ value, onChange }) {
  return (
    <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
      {categories.map((c) => (
        <button
          key={c}
          onClick={() => onChange(c)}
          aria-pressed={value === c}
          className={`cursor-pointer rounded-full border border-teal/30 px-4 py-2 text-sm transition active:scale-95 ${value === c ? 'bg-teal text-white' : 'hover:bg-teal/10'}`}
        >
          {c}
        </button>
      ))}
    </div>
  )
}