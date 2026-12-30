export default function SearchBar({ value, onChange }) {
  return (
    <label className="flex-1">
      Search places and titles
      <input type="search" value={value} onChange={(e) => onChange(e.target.value)} placeholder="explore places and titles" className="mt-1 w-full rounded-full border border-teal bg-white px-4 py-2 text-ink" />
    </label>
  )
}