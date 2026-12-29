import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="text-center">
      <h1>404</h1>
      <p>Looks like you wandered off the map.</p>
      <Link to="/">Back to home</Link>
    </div>
  )
}