import { configureStore } from '@reduxjs/toolkit';
import vehicleReducer from './slices/vehicleSlice';
import tripInformationsReducer from './slices/tripInformationsSlice';

export const store = configureStore({
  reducer: {
    vehicle: vehicleReducer,
    TripInformations: tripInformationsReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch; 