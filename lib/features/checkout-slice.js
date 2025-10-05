import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  activeTab: 'card',
  formData: {
    cardNumber: '',
    cardHolder: '',
    expiryDate: '',
    cvv: '',
    saveCard: false,
  },
  isLoginModalOpen: false,
  isOffersModalOpen: false,
  isFaqModalOpen: false,
  isSupportModalOpen: false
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
    },
    toggleLoginModal: (state) => {
      state.isLoginModalOpen = !state.isLoginModalOpen;
    },
    setLoginModalOpen: (state, action) => {
      state.isLoginModalOpen = action.payload;
    },
    toggleOffersModal: (state) => {
      state.isOffersModalOpen = !state.isOffersModalOpen;
    },
    setOffersModalOpen: (state, action) => {
      state.isOffersModalOpen = action.payload;
    },
    toggleFaqModal: (state) => {
      state.isFaqModalOpen = !state.isFaqModalOpen;
    },
    setFaqModalOpen: (state, action) => {
      state.isFaqModalOpen = action.payload;
    },
    toggleSupportModal: (state) => {
      state.isSupportModalOpen = !state.isSupportModalOpen;
    },
    setSupportModalOpen: (state, action) => {
      state.isSupportModalOpen = action.payload;
    }
  }
});

export const { setActiveTab, updateFormData, toggleLoginModal, setLoginModalOpen, toggleOffersModal, setOffersModalOpen, toggleFaqModal, setFaqModalOpen, toggleSupportModal, setSupportModalOpen } = checkoutSlice.actions;

export default checkoutSlice.reducer;