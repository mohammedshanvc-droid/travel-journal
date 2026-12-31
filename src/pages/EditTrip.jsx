import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate, useParams } from 'react-router-dom'
import TripForm from '../components/TripForm.jsx'
import TripImage from '../components/TripImage.jsx'
import { editTrip } from '../features/tripsSlice.js'
import { useToast } from '../context/ToastContext.jsx'

export default function EditTrip() {
  const { id } = useParams()
  const trip = useSelector((state) => state.trips.find((t) => t.id === id))
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const showToast = useToast()

  if (!trip) {
    return <p>Trip not found. <Link to="/" className="underline">Back to my trips</Link></p>
  }

  const handleEdit = (updated) => {
    dispatch(editTrip(updated))
    showToast('Journey updated')
    navigate('/')
  }

  return (
    <>
      <header className="relative overflow-hidden rounded-3xl text-white">
        <TripImage src="/images/form-bg.jpg" alt="Scenic travel view" className="h-105 w-full" />
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/35 px-4 pb-16 text-center">
          <h1 className="font-head text-4xl md:text-6xl">Edit journey</h1>
          <p className="mt-2 text-lg">Update your photos and memories.</p>
        </div>
      </header>

      <div className="relative -mt-32 px-3 md:px-8">
        <TripForm key={id} initialTrip={trip} onSubmit={handleEdit} buttonText="Save changes" />
      </div>
    </>
  )
}