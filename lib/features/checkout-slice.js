import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  activeTab: 'card',
  formData: {
    cardNumber: '',
    cardHolder: '',
    expiryDate: '',
    cvv: '',
    saveCard: false,
  }
};

export const checkoutSlice = createSlice({
  name: 'checkout',
  initialState,
  reducers: {
    setActiveTab: (state, action) => {
      state.activeTab = action.payload;
    },
    updateFormData: (state, action) => {
      state.formData = { ...state.formData, ...action.payload };
    }
  }
});

export const { setActiveTab, updateFormData } = checkoutSlice.actions;

export default checkoutSlice.reducer;