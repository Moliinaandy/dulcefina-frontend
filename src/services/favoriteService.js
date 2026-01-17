import api from './api';

export const favoriteService = {
    getFavorites: (userId) => {
        return api.get(`/favorites/${userId}`);
    },

    addFavorite: (userId, request) => {
        return api.post(`/favorites/${userId}/add`, request);
    },

    removeFavorite: (userId, productId) => {
        return api.delete(`/favorites/${userId}/remove/${productId}`);
    }
};