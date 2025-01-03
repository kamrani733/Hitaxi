import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface Basics {
  DropOffId: string | null;
  PickUpId: string | null;
  Distance: string | null;
  TripId: string | null;
}

const initialState: { Basics: Basics } = {
  Basics: {
    DropOffId: null,
    PickUpId: null,
    Distance: null,
    TripId: null,
  },
};

export const TripSlice = createSlice({
  name: 'recentAddress',
  initialState,
  reducers: {
    AddBasics: (state, action: PayloadAction<Basics>) => {
      state.Basics = action.payload;
    },
  },
});

// Action creators are generated for each case reducer function
export const { AddBasics } = TripSlice.actions;

export default TripSlice.reducer;
