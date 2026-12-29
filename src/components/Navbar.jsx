import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useTheme } from '../context/ThemeContext.jsx'

const linkClass = ({ isActive }) =>
  `border-b-4 transition hover:border-marigold ${isActive ? 'border-marigold' : 'border-transparent'}`

const buttonClass =
  'cursor-pointer rounded-lg border-2 border-teal px-4 py-1 transition hover:bg-teal hover:text-white active:scale-95'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { theme, toggleTheme } = useTheme()
  const close = () => setOpen(false)

  return (
    <header className="flex flex-wrap items-center justify-between gap-4 bg-white p-4 dark:bg-white/10">
      <Link to="/" onClick={close} className="font-head text-2xl">
        Travel Journal
      </Link>

      <button onClick={() => setOpen(!open)} aria-expanded={open} className={`${buttonClass} sm:hidden`}>
        Menu
      </button>

      <nav className={`${open ? 'flex' : 'hidden'} w-full flex-col items-start gap-4 sm:flex sm:w-auto sm:flex-row sm:items-center`}>
        <NavLink to="/" end onClick={close} className={linkClass}>Home</NavLink>
        <NavLink to="/add" onClick={close} className={linkClass}>Add trip</NavLink>
        <button onClick={toggleTheme} className={buttonClass}>
          {theme === 'light' ? 'Dark mode' : 'Light mode'}
        </button>
      </nav>
    </header>
  )
}