import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import TripForm from '../components/TripForm.jsx'
import TripImage from '../components/TripImage.jsx'
import { addTrip } from '../features/tripsSlice.js'
import { useToast } from '../context/ToastContext.jsx'

export default function AddTrip() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const showToast = useToast()

  const handleAdd = (trip) => {
    dispatch(addTrip(trip))
    showToast('Journey added')
    navigate('/')
  }

  return (
    <>
      <header className="relative overflow-hidden rounded-3xl text-white">
        <TripImage src="/images/form-bg.jpg" alt="Scenic travel view" className="h-105 w-full" />
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/35 px-4 pb-16 text-center">
          <h1 className="font-head text-4xl md:text-6xl">Add a journey</h1>
          <p className="mt-2 text-lg">Save your photos and memories.</p>
        </div>
      </header>

      <div className="relative -mt-32 px-3 md:px-8">
        <TripForm onSubmit={handleAdd} buttonText="Save journey" />
      </div>
    </>
  )
}