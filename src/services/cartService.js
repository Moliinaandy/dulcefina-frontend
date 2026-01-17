// src/services/cartService.js
import api from './api';

export const cartService = {
  getCart: (userId) => api.get(`/cart/${userId}`),
  addItem: (userId, itemRequest) => api.post(`/cart/${userId}/add`, itemRequest),
  updateItem: (userId, itemId, updateRequest) => api.put(`/cart/${userId}/item/${itemId}`, updateRequest),
  removeItem: (userId, itemId) => api.delete(`/cart/${userId}/item/${itemId}`),
  clearCart: (userId) => api.delete(`/cart/${userId}/clear`)
};