import React, { createContext, useContext, useReducer, useEffect } from 'react';

const CartContext = createContext();

const initialState = {
  cart: [],
  checkout: {
    address: { name: '', phone: '', barangay: '', municipality: '', province: '' },
    delivery: 'standard',
    payment: 'cod'
  }
};

function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD_TO_CART':
      const existing = state.cart.find(item => item.id === action.payload.id);
      if (existing) {
        return {
          ...state,
          cart: state.cart.map(item =>
            item.id === action.payload.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          )
        };
      }
      return { ...state, cart: [...state.cart, { ...action.payload, quantity: 1 }] };

    case 'UPDATE_QUANTITY':
      return {
        ...state,
        cart: state.cart.map(item =>
          item.id === action.payload.id
            ? { ...item, quantity: Math.max(1, action.payload.quantity) }
            : item
        )
      };

    case 'REMOVE_FROM_CART':
      return { ...state, cart: state.cart.filter(item => item.id !== action.payload) };

    case 'UPDATE_CHECKOUT':
      return { ...state, checkout: { ...state.checkout, ...action.payload } };

    case 'CLEAR_CART':
      return { ...state, cart: [] };

    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  // Load cart from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('cart');
    if (saved) {
      try {
        const cart = JSON.parse(saved);
        cart.forEach(item => dispatch({ type: 'ADD_TO_CART', payload: item }));
      } catch (e) {
        console.error('Error loading cart:', e);
      }
    }
  }, []);

  // Save cart to localStorage
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(state.cart));
  }, [state.cart]);

  const addToCart = (product) => dispatch({ type: 'ADD_TO_CART', payload: product });
  const updateQuantity = (id, quantity) => dispatch({ type: 'UPDATE_QUANTITY', payload: { id, quantity } });
  const removeFromCart = (id) => dispatch({ type: 'REMOVE_FROM_CART', payload: id });
  const updateCheckout = (data) => dispatch({ type: 'UPDATE_CHECKOUT', payload: data });
  const clearCart = () => dispatch({ type: 'CLEAR_CART' });

  const cartTotal = state.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const deliveryFees = { standard: 50, express: 100, pickup: 0 };
  const deliveryFee = deliveryFees[state.checkout.delivery] || 0;
  const orderTotal = cartTotal + deliveryFee;

  const value = {
    cart: state.cart,
    checkout: state.checkout,
    cartTotal,
    deliveryFee,
    orderTotal,
    addToCart,
    updateQuantity,
    removeFromCart,
    updateCheckout,
    clearCart
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within CartProvider');
  return context;
}