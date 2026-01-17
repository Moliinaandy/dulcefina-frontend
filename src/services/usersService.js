import api from './api';  
const BASE = '/users';  

export const userService = {
 
  getAll: async () => {
    const res = await api.get(BASE);
    return res.data;  
  },

  getById: async (id) => {
    const res = await api.get(`${BASE}/${id}`);
    return res.data;  
  },

  getByUsername: async (username) => {
    const res = await api.get(`${BASE}/by-username/${username}`);
    return res.data;  
  },

  create: async (req) => {
    const res = await api.post(BASE, req);
    return res.data;  
  },

  
  update: async (id, req) => {
    const res = await api.put(`${BASE}/${id}`, req);
    return res.data;  
  },


  delete: async (id) => {
    const res = await api.delete(`${BASE}/${id}`);
    return res;  
  },

 
  login: async (req) => {
    const res = await api.post(`${BASE}/login`, req);
    return res.data; 
 },
};