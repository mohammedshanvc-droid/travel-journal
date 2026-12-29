import { createSlice, nanoid } from '@reduxjs/toolkit'
import { sampleTrips } from '../data/sampleTrips.js'

const tripsSlice = createSlice({
  name: 'trips',
  initialState: sampleTrips,
  reducers: {
    addTrip: {
      reducer: (state, action) => {
        state.unshift(action.payload)
      },
      prepare: (trip) => ({ payload: { ...trip, id: nanoid() } }),
    },
    editTrip: (state, action) => {
      const index = state.findIndex((t) => t.id === action.payload.id)
      if (index !== -1) state[index] = action.payload
    },
    deleteTrip: (state, action) => state.filter((t) => t.id !== action.payload),
  },
})

export const { addTrip, editTrip, deleteTrip } = tripsSlice.actions
export default tripsSlice.reducer