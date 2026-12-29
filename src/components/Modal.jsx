import { useEffect, useRef } from 'react'

export default function Modal({ message, onConfirm, onCancel }) {
  const ref = useRef(null)

  useEffect(() => {
    ref.current.showModal()
  }, [])

  return (
    <dialog ref={ref} onClose={onCancel} className="m-auto w-80 rounded-2xl bg-white p-6 text-ink backdrop:bg-black/60 dark:bg-ink dark:text-mist">
      <p>{message}</p>
      <div className="mt-6 flex justify-end gap-3">
        <button onClick={onCancel} className="cursor-pointer rounded-full border border-teal px-4 py-1 hover:bg-teal hover:text-white">Cancel</button>
        <button onClick={onConfirm} className="cursor-pointer rounded-full bg-red-600 px-4 py-1 text-white hover:bg-red-700">Delete</button>
      </div>
    </dialog>
  )
}