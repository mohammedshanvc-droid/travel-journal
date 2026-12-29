import { useTheme } from './context/useTheme'

export default function App() {
  const { theme, toggleTheme } = useTheme()

  return (
    <main>
      <h1>Travel Journal</h1>
      <button onClick={toggleTheme}>
        {theme === 'light' ? 'Dark' : 'Light'} mode
      </button>
    </main>
  )
}