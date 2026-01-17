// src/services/productService.js
import api from './api';

const BASE = '/products';

export const productService = {
  listAll: () => api.get(BASE),
  getById: (id) => api.get(`${BASE}/${id}`),
  create: (payload) => api.post(BASE, payload),
  update: (id, payload) => api.put(`${BASE}/${id}`, payload),
  remove: (id) => api.delete(`${BASE}/${id}`),
  // si tienes endpoint para activos:
  listActive: () => api.get(`${BASE}/active`)
};
