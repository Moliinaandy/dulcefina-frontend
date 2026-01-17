import api from './api';

export const orderService = {
    createOrder: (userId, checkoutRequest) => {
        return api.post(`/orders/${userId}/create`, checkoutRequest);
    },

    /* Obtiene el historial de pedidos de un usuario. */
    getMyOrders: (userId) => {
        return api.get(`/orders/${userId}/my-orders`);
    },

    /* Obtiene un pedido específico de un usuario. */
    getUserOrderById: (userId, orderId) => {
        return api.get(`/orders/${userId}/order/${orderId}`);
    },

    /* [ADMIN] Obtiene todos los pedidos. */
    getAllOrders: () => {
        return api.get('/orders/admin/all');
    },

    /* [ADMIN] Actualiza el estado de un pedido. */
    updateStatus: (orderId, statusRequest) => {
        return api.put(`/orders/admin/${orderId}/status`, statusRequest);
    }
};