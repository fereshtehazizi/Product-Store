import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "../features/cartSlice";
import toastReducer from "../features/toastSlice";

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    toast: toastReducer,

  },
});