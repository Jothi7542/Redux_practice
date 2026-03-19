// step 1
import { createSlice } from "@reduxjs/toolkit";

// declare an initialState for the Slice
const initialState = {
  profile: "", // user (or) manager (or)
  numberOfCustomers: 0, // take any input as number
};

const dashboardSlice = createSlice({
  name: "pages/dashboard",
  initialState,
  reducers: {
    setProfile: (state, action) => {
      state.profile = action.payload;
    },
    setCustomerCount: (state, action) => {
      state.numberOfCustomers = action.payload;
    },
  },
});

export const { setProfile, setCustomerCount } = dashboardSlice.actions;

export default dashboardSlice.reducer;
