import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface AuthState {
  isLoggedRecently: boolean;
}

const initialState: AuthState = {
  isLoggedRecently: false,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setLoggedRecently: (state, action: PayloadAction<boolean>) => {
      state.isLoggedRecently = action.payload;
    },
  },
});

export const { setLoggedRecently } = authSlice.actions;
export default authSlice.reducer;
