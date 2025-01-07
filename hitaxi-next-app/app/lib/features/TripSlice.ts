import { PromoType } from '@/app/core/types/promos.type';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface Basics {
  DropOffId: string | null;
  PickUpId: string | null;
  Distance: string | null;
}

const initialState: { Basics: Basics; promos: PromoType[] } = {
  Basics: {
    DropOffId: null,
    PickUpId: null,
    Distance: null,
  },
  promos: [],
};

export const TripSlice = createSlice({
  name: 'TripFlow',
  initialState,
  reducers: {
    AddBasics: (state, action: PayloadAction<Basics>) => {
      state.Basics = action.payload;
    },
    AddPromos: (state, action: PayloadAction<any>) => {
      state.promos.push(action.payload);
    },
  },
});

export const { AddBasics, AddPromos } = TripSlice.actions;
export default TripSlice.reducer;
