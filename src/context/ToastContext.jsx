import { createContext, useContext, useEffect, useState } from 'react'

const ToastContext = createContext()

export function ToastProvider({ children }) {
  const [toast, setToast] = useState(null)

  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(null), 3000)
    return () => clearTimeout(timer)
  }, [toast])

  const showToast = (message) => setToast({ message })

  return (
    <ToastContext.Provider value={showToast}>
      {children}
      <div role="status" className="fixed bottom-4 right-4 z-50">
        {toast && <p className="rounded-lg bg-teal px-5 py-3 text-white shadow-lg">{toast.message}</p>}
      </div>
    </ToastContext.Provider>
  )
}

export const useToast = () => useContext(ToastContext)