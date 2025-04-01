import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface TripInformationsState {
  pickupAddress: string | null;
  dropoffAddress: string | null;
}

const initialState: TripInformationsState = {
  pickupAddress: null,
  dropoffAddress: null,
};

const tripInformationsSlice = createSlice({
  name: 'TripInformations',
  initialState,
  reducers: {
    setPickupAddress: (state, action: PayloadAction<string | null>) => {
      state.pickupAddress = action.payload;
    },
    setDropoffAddress: (state, action: PayloadAction<string | null>) => {
      state.dropoffAddress = action.payload;
    },
    clearTripInformations: (state) => {
      state.pickupAddress = null;
      state.dropoffAddress = null;
    },
  },
});

export const { setPickupAddress, setDropoffAddress, clearTripInformations } = tripInformationsSlice.actions;
export default tripInformationsSlice.reducer; 