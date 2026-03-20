import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { cartAPI, savedItemsAPI } from '../services/api';

const CartContext = createContext();

const initialState = {
  cart: [],
  completedOrders: [],
  savedItems: [],
  checkout: {
    address: { name: '', phone: '', barangay: '', municipality: '', province: '' },
    delivery: 'standard',
    payment: 'cod'
  },
  notification: null
};

function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD_TO_CART':
      const existing = state.cart.find(item => item.id === action.payload.id && item.size === action.payload.size);
      if (existing) {
        return {
          ...state,
          cart: state.cart.map(item =>
            item.id === action.payload.id && item.size === action.payload.size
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

    case 'SAVE_COMPLETED_ORDER':
      return {
        ...state,
        completedOrders: [...state.completedOrders, action.payload]
      };

    case 'CLEAR_CART':
      return { ...state, cart: [] };

    case 'SHOW_NOTIFICATION':
      return { ...state, notification: action.payload };

    case 'ADD_TO_SAVED':
      const existsInSaved = state.savedItems.find(item => item.id === action.payload.id);
      if (!existsInSaved) {
        return { ...state, savedItems: [...state.savedItems, action.payload] };
      }
      return state;

    case 'REMOVE_FROM_SAVED':
      return { ...state, savedItems: state.savedItems.filter(item => item.id !== action.payload) };

    case 'HIDE_NOTIFICATION':
      return { ...state, notification: null };

    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  // Load cart and saved items from backend API
  useEffect(() => {
    const loadData = async () => {
      try {
        // Load cart
        const cartResponse = await cartAPI.getCart();
        if (cartResponse && cartResponse.length > 0) {
          cartResponse.forEach(item => dispatch({ type: 'ADD_TO_CART', payload: item }));
        }

        // Load saved items
        const savedItemsResponse = await savedItemsAPI.getSavedItems();
        if (savedItemsResponse && savedItemsResponse.length > 0) {
          savedItemsResponse.forEach(item => dispatch({ type: 'ADD_TO_SAVED', payload: item }));
        }
      } catch (e) {
        console.error('Error loading data:', e);
      }
    };
    loadData();
  }, []);

  // Save cart to backend API
  useEffect(() => {
    const saveCart = async () => {
      try {
        await cartAPI.saveCart(state.cart);
      } catch (e) {
        console.error('Error saving cart:', e);
      }
    };
    if (state.cart.length >= 0) { // Save on mount and cart changes
      saveCart();
    }
  }, [state.cart]);

  // Save saved items to backend API
  useEffect(() => {
    const saveSavedItems = async () => {
      try {
        await savedItemsAPI.saveSavedItems(state.savedItems);
      } catch (e) {
        console.error('Error saving saved items:', e);
      }
    };
    if (state.savedItems.length >= 0) { // Save on mount and saved items changes
      saveSavedItems();
    }
  }, [state.savedItems]);

  const addToCart = (product) => {
    dispatch({ type: 'ADD_TO_CART', payload: product });

    // Show notification
    dispatch({
      type: 'SHOW_NOTIFICATION',
      payload: {
        message: `${product.name} (${product.size}) added to cart`,
        quantity: 1,
        type: 'success'
      }
    });

    // Auto-hide notification after 3 seconds
    setTimeout(() => {
      dispatch({ type: 'HIDE_NOTIFICATION' });
    }, 3000);
  };
  const updateQuantity = (id, quantity) => dispatch({ type: 'UPDATE_QUANTITY', payload: { id, quantity } });
  const removeFromCart = (id) => dispatch({ type: 'REMOVE_FROM_CART', payload: id });
  const updateCheckout = (data) => dispatch({ type: 'UPDATE_CHECKOUT', payload: data });
  const saveCompletedOrder = (orderData) => dispatch({ type: 'SAVE_COMPLETED_ORDER', payload: orderData });
  const clearCart = () => dispatch({ type: 'CLEAR_CART' });
  const addToSaved = (product) => dispatch({ type: 'ADD_TO_SAVED', payload: product });
  const removeFromSaved = (id) => dispatch({ type: 'REMOVE_FROM_SAVED', payload: id });

  const cartTotal = state.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const deliveryFees = { standard: 50, express: 100, pickup: 0 };
  const deliveryFee = deliveryFees[state.checkout.delivery] || 0;
  const orderTotal = cartTotal + deliveryFee;

  const value = {
    cart: state.cart,
    completedOrders: state.completedOrders,
    savedItems: state.savedItems,
    checkout: state.checkout,
    notification: state.notification,
    cartTotal,
    deliveryFee,
    orderTotal,
    addToCart,
    updateQuantity,
    removeFromCart,
    updateCheckout,
    saveCompletedOrder,
    clearCart,
    addToSaved,
    removeFromSaved
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within CartProvider');
  return context;
}
