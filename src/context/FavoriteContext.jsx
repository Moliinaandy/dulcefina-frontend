import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { favoriteService } from '../services/favoriteService';
import { useAuth } from './AuthContext';

const FavoriteContext = createContext();

export const useFavorite = () => {
  const context = useContext(FavoriteContext);
  if (!context) {
    throw new Error('useFavorite must be used within a FavoriteProvider');
  }
  return context;
};

export const FavoriteProvider = ({ children }) => {
  const [favoriteIds, setFavoriteIds] = useState(new Set());
  const [favoriteProducts, setFavoriteProducts] = useState([]); 
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { user, logout } = useAuth();

  const fetchFavorites = useCallback(async () => {
    if (!user) {
      setFavoriteIds(new Set());
      setFavoriteProducts([]);
      setLoading(false);
      return;
    }
    try {
      setLoading(true);
      const res = await favoriteService.getFavorites(user.userId);
      const products = res.data || [];
      setFavoriteProducts(products);
      setFavoriteIds(new Set(products.map(p => p.productId))); 
      setError(null);
    } catch (err) {
      console.error("Error fetching favorites:", err);
       if (err.response && (err.response.status === 401 || err.response.status === 403)) {
         setError("Sesión expirada al cargar favoritos.");
         logout();
       } else {
         setError('No se pudieron cargar los favoritos.');
       }
       setFavoriteIds(new Set());
       setFavoriteProducts([]);
    } finally {
      setLoading(false);
    }
  }, [user, logout]);

  useEffect(() => {
    fetchFavorites();
  }, [fetchFavorites]);

  // Add a favorite
  const addFavorite = async (productId) => {
    if (!user) throw new Error("Usuario no autenticado");
    setFavoriteIds(prev => new Set(prev).add(productId)); 
    try {
      const res = await favoriteService.addFavorite(user.userId, { productId });
      const updatedProducts = res.data || [];
      setFavoriteProducts(updatedProducts);
      setFavoriteIds(new Set(updatedProducts.map(p => p.productId)));
    } catch (err) {
       console.error("Error adding favorite:", err);
       setFavoriteIds(prev => {
           const newSet = new Set(prev);
           newSet.delete(productId);
           return newSet;
       });
       throw err; 
    }
  };

  const removeFavorite = async (productId) => {
    if (!user) throw new Error("Usuario no autenticado");
    setFavoriteIds(prev => {
        const newSet = new Set(prev);
        newSet.delete(productId);
        return newSet;
    });
    try {
      const res = await favoriteService.removeFavorite(user.userId, productId);
      const updatedProducts = res.data || [];
      setFavoriteProducts(updatedProducts);
      setFavoriteIds(new Set(updatedProducts.map(p => p.productId)));
    } catch (err) {
      console.error("Error removing favorite:", err);
      setFavoriteIds(prev => new Set(prev).add(productId)); 
      throw err;
    }
  };

  const isFavorite = (productId) => favoriteIds.has(productId);
  const favoriteCount = favoriteIds.size;

  const value = {
    favoriteProducts,
    favoriteIds,
    loading,
    error,
    favoriteCount,
    isFavorite,
    addFavorite,
    removeFavorite,
    fetchFavorites
  };

  return <FavoriteContext.Provider value={value}>{children}</FavoriteContext.Provider>;
};