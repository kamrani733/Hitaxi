import { Address } from '@/app/core/types/Address.type';
import { PromoType } from '@/app/core/types/promos.type';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

const initialState: {
  PendingTripResponseObj: any;
  promos: PromoType[];
  carType: Number;
  tripCost: Number;
} = {
  PendingTripResponseObj: {},
  promos: [],
  carType: 0,
  tripCost: 0,
};

export const TripSlice = createSlice({
  name: 'TripSlice',
  initialState,
  reducers: {
    AddPromos: (state, action: PayloadAction<any>) => {
      state.promos.push(action.payload);
    },
    DeletePromo: (state, action: PayloadAction<string>) => {
      state.promos = state.promos.filter((obj) => obj.id !== action.payload);
    },
    SetCarType: (state, action: PayloadAction<number>) => {
      state.carType = action.payload;
    },
    SetTripCost: (state, action: PayloadAction<number>) => {
      state.tripCost = action.payload;
    },
    SetTripObj: (state, action: PayloadAction<any>) => {
      state.PendingTripResponseObj = action.payload;
    },
    ResetTripStates: () => initialState,
  },
});

export const { AddPromos, DeletePromo, SetCarType, SetTripCost, SetTripObj, ResetTripStates } = TripSlice.actions;
export default TripSlice.reducer;
