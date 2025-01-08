import { Address } from '@/app/core/types/Address.type';
import { PromoType } from '@/app/core/types/promos.type';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface Basics {
  DropOfObj: Address | null;
  PickUpObj: Address | null;
  Distance: string | null;
}

const initialState: {
  Basics: Basics;
  promos: PromoType[];
  carType: Number;
} = {
  Basics: {
    DropOfObj: null,
    PickUpObj: null,
    Distance: null,
  },
  promos: [],
  carType: 1,
};

export const TripSlice = createSlice({
  name: 'TripSlice',
  initialState,
  reducers: {
    SetBasics: (state, action: PayloadAction<any>) => {
      state.Basics = action.payload;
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
  },
});

export const { SetBasics, AddPromos, DeletePromo, SetCarType } =
  TripSlice.actions;
export default TripSlice.reducer;
