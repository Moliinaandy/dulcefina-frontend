import api from './api.js';

export const login = async (usernameOrEmail, password) => {
  try {
    const response = await api.post('/users/login', { usernameOrEmail, password });
    return response.data; // { token, user }
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const requestVerificationCode = async (userData) => {
    try {
        const response = await api.post('/users/request-verification', userData);
        return response.data;
    } catch (error) {
        throw new Error(error.response?.data || 'Error al solicitar el código de verificación');
    }
};

// --- Verificar y Registrar ---
export const verifyAndRegister = async (email, code, userData) => {
    try {
        const response = await api.post('/users/verify-and-register', { 
            email, 
            code, 
            userData
        });
        return response.data;
    } catch (error) {
        throw new Error(error.response?.data || 'Error en la verificación o registro');
    }
};