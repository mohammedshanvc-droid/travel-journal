import { createSlice } from '@reduxjs/toolkit'
import { sampleTrips } from '../../data/sampleTrips'

const tripsSlice = createSlice({
  name: 'trips',
  initialState: sampleTrips,
  reducers: {
    deleteTrip: (state, action) => state.filter(t => t.id !== action.payload),
  },
})

export const { deleteTrip } = tripsSlice.actions
export default tripsSlice.reducer
