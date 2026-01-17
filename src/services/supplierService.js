import api from './api';

const BASE_URL = '/suppliers';

export const supplierService = {

  listAll: () => {
    return api.get(BASE_URL);
  },

  create: (supplierData) => {
    return api.post(BASE_URL, supplierData);
  },

  update: (id, supplierData) => {
    return api.put(`${BASE_URL}/${id}`, supplierData);
  },

  remove: (id) => {
    return api.delete(`${BASE_URL}/${id}`);
  }
};