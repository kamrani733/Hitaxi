import { Address, TripAddress } from '@/app/core/types/Address.type';
import { PromoType } from '@/app/core/types/promos.type';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

type InitialStateType = {
  PendingTripResponseObj: any;
  promos: PromoType[];
  carType: Number;
  tripCost: Number;
  pickupAddress: TripAddress;
  dropoffAddress: TripAddress;
};

const initialState: InitialStateType = {
  PendingTripResponseObj: {},
  promos: [],
  carType: 0,
  tripCost: 0,
  pickupAddress: {
    lat: 0,
    lng: 0,
    name: '',
    description: '',
    id: 'pickup',
  },
  dropoffAddress: {
    lat: 0,
    lng: 0,
    name: '',
    description: '',
    id: 'dropoff',
  },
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
    SetPickupAddress: (state, action: PayloadAction<TripAddress>) => {
      state.pickupAddress = action.payload;
    },
    SetDropoffAddress: (state, action: PayloadAction<TripAddress>) => {
      state.dropoffAddress = action.payload;
    },

    ResetTripStates: () => initialState,

    SetAllInformations: (state, action: PayloadAction<InitialStateType>) => {
      console.log('SetAllInformations called with:', action.payload);
      state.carType = action.payload.carType;
      state.pickupAddress = action.payload.pickupAddress;
      state.dropoffAddress = action.payload.dropoffAddress;
      state.tripCost = action.payload.tripCost;
      state.promos = action.payload.promos;
      state.PendingTripResponseObj = action.payload.PendingTripResponseObj;
    },
  },
});

export const {
  SetPickupAddress,
  SetDropoffAddress,
  AddPromos,
  DeletePromo,
  SetCarType,
  SetTripCost,
  SetTripObj,
  ResetTripStates,
  SetAllInformations,
} = TripSlice.actions;
export default TripSlice.reducer;
