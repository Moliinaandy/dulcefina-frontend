import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { cartService } from '../services/cartService'
import { useAuth } from './AuthContext'

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart debe ser usado dentro de un CartProvider');
  }
  return context;
};

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { user, logout } = useAuth(); 

  const fetchCart = useCallback(async () => {
    if (!user) {
      setCart(null); 
      setLoading(false);
      return;
    }
    try {
      setLoading(true);
      const res = await cartService.getCart(user.userId);
      setCart(res.data);
      setError(null);
    } catch (err) {
      console.error("Error en CartContext al cargar el carrito:", err);

      if (err.response && (err.response.status === 401 || err.response.status === 403)) {
        setError("Tu sesión ha expirado.");
        logout();
      } else {
        setError('No se pudo cargar el carrito.');
      }
      setCart(null); 
    } finally {
      setLoading(false);
    }
  }, [user, logout]);

  useEffect(() => {
    fetchCart();
  }, [fetchCart]);

  
  // funciones para modificar el carrito

  const addItem = async (request) => {
    if (!user) throw new Error("Usuario no autenticado");
    try {
      const res = await cartService.addItem(user.userId, request);
      setCart(res.data);
    } catch (err) {
      console.error("Error en CartContext.addItem:", err);
      throw err; 
    }
  };

  const removeItem = async (cartItemId) => {
    if (!user) throw new Error("Usuario no autenticado");
    try {
      const res = await cartService.removeItem(user.userId, cartItemId);
      setCart(res.data);
    } catch (err) {
      console.error("Error en CartContext.removeItem:", err);
      throw err;
    }
  };

  const updateQty = async (cartItemId, quantity) => {
    if (!user) throw new Error("Usuario no autenticado");
    
    if (quantity <= 0) {
      return await removeItem(cartItemId); 
    }
    
    try {
      const res = await cartService.updateItem(user.userId, cartItemId, { quantity });
      setCart(res.data); 
    } catch (err) {
      console.error("Error en CartContext.updateQty:", err);
      throw err;
    }
  };

  // calcula la cantidad total de items
  const cartCount = cart?.items?.reduce((sum, item) => sum + item.quantity, 0) || 0;

  const value = {
    cart,
    loading,
    error,
    cartCount,
    fetchCart,
    addItem,
    removeItem,
    updateQty
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};