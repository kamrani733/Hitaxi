import { Address } from '@/app/core/types/Address.type';
import { PromoType } from '@/app/core/types/promos.type';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface Basics {
  DropOfObj: Address | null;
  PickUpObj: Address | null;
  Distance: string | null;
}

const initialState: {
  Basics: any;
  promos: PromoType[];
  carType: Number;
  tripCost: Number;
} = {
  Basics: {
    DropOffObj: {},
    PickUpObj: {},
    Distance: null,
  },
  promos: [],
  carType: 1,
  tripCost: 0,
};

export const TripSlice = createSlice({
  name: 'TripSlice',
  initialState,
  reducers: {
    SetBasics: (state, action: PayloadAction<any>) => {
      state.Basics.Distance = action.payload.Distance;
      state.Basics.DropOffObj = action.payload.DropOffObj;
      state.Basics.PickUpObj = action.payload.PickUpObj;
    },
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
  },
});

export const { SetBasics, AddPromos, DeletePromo, SetCarType, SetTripCost } =
  TripSlice.actions;
export default TripSlice.reducer;
