import api from './api';

export const dashboardService = {
    /* Obtiene los KPIs principales (Ingresos mes, Pedidos mes, Pendientes ahora, Clientes nuevos mes) */
    getKpis: () => {
        return api.get('/dashboard/kpis'); 
    },

    /* Obtiene la lista de productos con stock bajo (stock <= minStock) */
    getLowStockProducts: () => {
        return api.get('/dashboard/low-stock'); 
    },

    /* Obtiene los datos de ventas diarias para el gráfico de línea (últimos 30 días) */
    getDailySales: (days = 30) => {
        return api.get(`/dashboard/daily-sales?days=${days}`);
    },

    /* Obtiene el top 5 de productos más vendidos del último mes */
    getTopSellingProducts: (limit = 5) => {
        return api.get(`/dashboard/top-products?limit=${limit}`);
    },

    /* Obtiene el conteo de pedidos activos por estado (Pendiente, En Preparación, Enviado) */
    getActiveOrderStatusCounts: () => {
        return api.get('/dashboard/order-status-counts');
    }
};