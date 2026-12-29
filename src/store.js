import { configureStore } from '@reduxjs/toolkit'
import tripsReducer from './features/trips/tripsSlice'

export const store = configureStore({ reducer: { trips: tripsReducer } })