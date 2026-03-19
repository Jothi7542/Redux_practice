// step 1 -> import createSlice from reduxjs toolkit
import { createSlice } from "@reduxjs/toolkit";

// step 2 -> create an initialState for the central store for homeslice
const initialState = {
  name: "",
  phone: "",
};

// step 3 -> you have to create a customSlice for the Home page
const homeSlice = createSlice({
  name: "pages/home", // you need to give one name
  initialState: initialState,
  reducers: {
    //   how I am going to change the name and phone
    //   declare a particular action variable -> setPhone, setName
    //   syntax -> setPhone : ()=>{}
    setName: (state, action) => {
      state.name = action.payload;
    },
    setPhone: (state, action) => {
      state.phone = action.payload;
    },
  },
});

// step 4
export const { setName, setPhone } = homeSlice.actions; // to be used for dispatching the state 
// components to central store -> actions -> setName, setPhone

export default homeSlice.reducer // making central store configurations
