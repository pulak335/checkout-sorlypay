import { useSelector, useDispatch } from 'react-redux';
import { addItem, removeItem, clearCart } from '@/lib/features/checkout-slice';

export const useCheckout = () => {
  const dispatch = useDispatch();
  const { items, total } = useSelector((state) => state.checkout);

  const addToCart = (item) => {
    dispatch(addItem(item));
  };

  const removeFromCart = (itemId) => {
    dispatch(removeItem(itemId));
  };

  const clearCheckout = () => {
    dispatch(clearCart());
  };

  return {
    items,
    total,
    addToCart,
    removeFromCart,
    clearCheckout,
  };
};