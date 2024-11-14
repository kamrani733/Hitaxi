import { createSlice, PayloadAction } from '@reduxjs/toolkit';

// Define the Address interface
interface Address {
  name: string;
  description: string;
  id: string;
  lat: number;
  lng: number;
}

// Define the AddressState interface
export interface AddressState {
  value: Address[]; // Specify that value is an array of Address objects
}

// Define initial state
const initialState: AddressState = {
  value: [],
};

// Create the slice
export const AddressSlice = createSlice({
  name: 'recentAddress',
  initialState,
  reducers: {
    addAddress: (state, action: PayloadAction<Address>) => {
      const newAddress = action.payload;

      // Check if the address already exists by its 'name' or 'id'
      const addressExists = state.value.some(
        (address) => address.name === newAddress.name
      );

      // Only add the address if it doesn't already exist
      if (!addressExists) {
        state.value.push(newAddress);
      } else {
        console.warn('Address already exists!');
      }
    },
    deleteAddresses: (state) => {
      state.value = []; // This is now correctly typed
    },
    resetState: (state) => {
      state.value = []; // This is now correctly typed
    },
  },
});

// Action creators are generated for each case reducer function
export const { addAddress, resetState } = AddressSlice.actions;

export default AddressSlice.reducer;
