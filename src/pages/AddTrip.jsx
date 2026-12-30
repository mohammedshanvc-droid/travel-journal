import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import TripForm from '../components/TripForm.jsx'
import { addTrip } from '../features/tripsSlice.js'
import { useToast } from '../context/ToastContext.jsx'
export default function AddTrip() {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const handleAdd = (trip) => {
    dispatch(addTrip(trip))
    navigate('/')
  }

  return (
    <>
      <h1 className="font-head text-3xl">Add a trip</h1>
      <TripForm onSubmit={handleAdd} buttonText="Save trip" />
    </>
  )
}