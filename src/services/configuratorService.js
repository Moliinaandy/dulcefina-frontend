// src/services/configuratorService.js
import api from './api';

const BASE = '/configurator';

export const configuratorService = {
  getOptions: async () => {
    const res = await api.get(`${BASE}/options`);
    // backend responde { groups: [...] }
    return res.data?.groups ?? res.data ?? [];
  },

  preview: async (payload) => {
    // payload: { quantity, sizeOptionId, optionValueIds, basePrice }
    const res = await api.post(`${BASE}/preview`, payload);
    return res.data; // { estimatedPrice, previewLayerUrls, requiredRawMaterials }
  },

  checkAvailability: async (payload) => {
    const res = await api.post(`${BASE}/check-availability`, payload);
    return res.data; // { ok: boolean, details: [...] }
  }
};
