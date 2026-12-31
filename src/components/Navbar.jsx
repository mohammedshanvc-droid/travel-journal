import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useTheme } from '../context/ThemeContext.jsx'

const linkClass = ({ isActive }) =>
  `rounded-full px-4 py-2 transition hover:bg-teal/15 active:scale-95 ${isActive ? 'bg-teal/15 font-semibold' : ''}`

const buttonClass =
  'cursor-pointer rounded-full border border-teal/40 bg-white/10 px-4 py-2 transition hover:bg-teal/15 active:scale-95'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { theme, toggleTheme } = useTheme()
  const close = () => setOpen(false)

  return (
    <header className="sticky top-0 z-40 border-b border-white/30 bg-white/40 shadow-sm backdrop-blur-lg dark:border-white/10 dark:bg-ink/40">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 p-4">
        <Link to="/" onClick={close} className="font-head text-2xl">
          Safar Diaries
        </Link>

        <button onClick={() => setOpen(!open)} aria-expanded={open} className={`${buttonClass} sm:hidden`}>
          {open ? 'Close' : 'Menu'}
        </button>

        <nav className={`${open ? 'flex' : 'hidden'} w-full flex-col items-start gap-2 sm:flex sm:w-auto sm:flex-row sm:items-center`}>
          <NavLink to="/" end onClick={close} className={linkClass}>Home</NavLink>
          <NavLink to="/add" onClick={close} className={linkClass}>Add journey</NavLink>
          <button onClick={toggleTheme} className={buttonClass}>
            {theme === 'light' ? 'Dark mode' : 'Light mode'}
          </button>
        </nav>
      </div>
    </header>
  )
}