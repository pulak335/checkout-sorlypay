import { configureStore } from '@reduxjs/toolkit';
import checkoutReducer from './features/checkout-slice';

export const store = configureStore({
  reducer: {
    checkout: checkoutReducer,
  },
});