import { configureStore } from '@reduxjs/toolkit'
import tripsReducer from './tripsSlice.js'

export const store = configureStore({
  reducer: { trips: tripsReducer },
})