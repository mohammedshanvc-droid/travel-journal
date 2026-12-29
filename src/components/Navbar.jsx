const linkStyle = ({ isActive }) =>
  `transition hover:text-primary active:opacity-70 ${isActive ? 'font-semibold text-primary' : ''}`

return (
  <nav className="flex flex-wrap items-center justify-between bg-surface p-4">
    <Link to="/" onClick={close} className="text-xl font-semibold hover:text-primary">Travel Journal</Link>
    <button className="btn sm:hidden" aria-label="Menu" aria-expanded={open}
      onClick={() => setOpen(!open)}>☰</button>
    <div className={`${open ? 'flex' : 'hidden'} w-full flex-col items-center gap-4 pt-4 sm:flex sm:w-auto sm:flex-row sm:pt-0`}>
      <NavLink to="/" onClick={close} className={linkStyle}>Home</NavLink>
      <NavLink to="/add" onClick={close} className={linkStyle}>Add Trip</NavLink>
      <button className="btn" onClick={toggleTheme}>{theme === 'light' ? 'Dark' : 'Light'} mode</button>
    </div>
  </nav>
)