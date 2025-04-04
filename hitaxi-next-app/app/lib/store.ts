import { configureStore } from '@reduxjs/toolkit';
import AddressSlice from './features/AddressSlice';
import TripSlice from './features/TripSlice';
import vehicleReducer from './features/vehicleSlice';
export const makeStore = () => {
  return configureStore({
    reducer: {
      recentAddress: AddressSlice,
      TripInformations: TripSlice,
      vehicle: vehicleReducer,
    },
  });
};
// Infer the type of makeStore
export type AppStore = ReturnType<typeof makeStore>;
// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<AppStore['getState']>;
export type AppDispatch = AppStore['dispatch'];
