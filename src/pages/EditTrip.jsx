import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate, useParams } from 'react-router-dom'
import TripForm from '../components/TripForm.jsx'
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
    showToast('Trip updated')
    navigate('/')
  }

  return (
    <>
      <h1 className="font-head text-3xl">Edit trip</h1>
      <TripForm key={id} initialTrip={trip} onSubmit={handleEdit} buttonText="Save changes" />
    </>
  )
}