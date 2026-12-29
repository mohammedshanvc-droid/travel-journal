import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="py-16 text-center">
      <h1 className="font-head text-3xl">This page is off the map</h1>
      <Link to="/" className="mt-4 inline-block underline hover:text-teal">
        Back to my trips
      </Link>
    </div>
  )
}