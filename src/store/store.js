// make a central configuration for my store
//  i need to import the two slice functions here

// and make a common configurations
// step 1
import { configureStore } from "@reduxjs/toolkit";
import homeReducer from "./reducer/homeSlice";
import dashboardReducer from "./reducer/dashboardSlice";
import productsReducer from "./reducer/productSlice";

const commonStore = configureStore({
  reducer: {
    homeReducer,
    dashboardReducer,
    productsReducer,
  },
});

export default commonStore;
// to be used inside main.jsx (src/main.jsx)
