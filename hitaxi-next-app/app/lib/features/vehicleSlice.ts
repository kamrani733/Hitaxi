import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { ItemObjType } from '@/app/core/types/Vehicle.type';

interface VehicleState {
  selectedVehicle: ItemObjType | null;
}

const initialState: VehicleState = {
  selectedVehicle: null,
};

const vehicleSlice = createSlice({
  name: 'vehicle',
  initialState,
  reducers: {
    setSelectedVehicle: (state, action: PayloadAction<ItemObjType | null>) => {
      state.selectedVehicle = action.payload;
    },
    clearSelectedVehicle: (state) => {
      state.selectedVehicle = null;
    },
  },
});

export const { setSelectedVehicle, clearSelectedVehicle } = vehicleSlice.actions;
export default vehicleSlice.reducer; 