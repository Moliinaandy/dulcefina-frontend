import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '../../components/public/Header';
import Footer from '../../components/public/Footer';
import { dashboardService } from '../../services/dashboardService';
import { FaBoxes, FaChartLine, FaUsers, FaExclamationTriangle, FaStar } from 'react-icons/fa';
import KpiCard from '../../components/admin/dashboard/KpiCard';
import SalesChart from '../../components/admin/dashboard/SalesChart';
import LowStockTable from '../../components/admin/dashboard/LowStockTable';
import TopProductsList from '../../components/admin/dashboard/TopProductsList';
import OrderStatusChart from '../../components/admin/dashboard/OrderStatusChart';

const Dashboard = () => {
    const [kpis, setKpis] = useState(null);
    const [lowStock, setLowStock] = useState([]);
    const [salesData, setSalesData] = useState([]);
    const [topProducts, setTopProducts] = useState([]); 
    const [statusCounts, setStatusCounts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
            const fetchData = async () => {
                setLoading(true);
                setError(null);
                try {
                    const [
                        kpiRes, 
                        lowStockRes, 
                        salesRes, 
                        topProductsRes, 
                        statusCountsRes
                    ] = await Promise.all([
                        dashboardService.getKpis(),
                        dashboardService.getLowStockProducts(),
                        dashboardService.getDailySales(),
                        dashboardService.getTopSellingProducts(5),
                        dashboardService.getActiveOrderStatusCounts()
                    ]);

                    setKpis(kpiRes.data);
                    setLowStock(lowStockRes.data);
                    setSalesData(salesRes.data);
                    setTopProducts(topProductsRes.data);
                    setStatusCounts(statusCountsRes.data);

                } catch (err) {
                    console.error("Error cargando datos del dashboard:", err);
                    setError("No se pudieron cargar los datos del dashboard.");
                } finally {
                    setLoading(false);
                }
            };

            fetchData();
        }, []);

    return (
        <div className="min-h-screen flex flex-col bg-gray-100 text-gray-700">
            <Header />

            <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-6">Dashboard</h1>

                {/* --- Fila 1: KPIs Principales --- */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    <KpiCard 
                        title="Ingresos (Mes)" 
                        value={loading ? '...' : `S/ ${kpis?.monthlyRevenue?.toFixed(2) || '0.00'}`}
                        icon={<FaChartLine />}
                        loading={loading}
                    />
                    <KpiCard 
                        title="Pedidos (Mes)" 
                        value={loading ? '...' : (kpis?.monthlyOrders || 0)}
                        icon={<FaBoxes />}
                        loading={loading}
                    />
                    <KpiCard 
                        title="Pedidos Pendientes" 
                        value={loading ? '...' : (kpis?.pendingOrders || 0)}
                        icon={<FaExclamationTriangle />}
                        loading={loading}
                    />
                    <KpiCard 
                        title="Clientes Nuevos (Mes)" 
                        value={loading ? '...' : (kpis?.newCustomers || 0)}
                        icon={<FaUsers />}
                        loading={loading}
                    />
                </div>

                {/* --- Fila 2: Gráficos de Ventas y Estado --- */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                    <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow border border-gray-200">
                        <h2 className="text-xl font-semibold mb-4">Ventas Últimos 30 Días</h2>
                        {loading ? (
                            <div className="h-[300px] flex items-center justify-center text-gray-500">Cargando gráfico...</div>
                        ) : (
                            <SalesChart data={salesData} />
                        )}
                    </div>
                    <div className="bg-white p-6 rounded-lg shadow border border-gray-200">
                        <h2 className="text-xl font-semibold mb-4">Estado Pedidos</h2>
                        {loading ? (
                            <div className="h-[300px] flex items-center justify-center text-gray-500">Cargando...</div>
                        ) : (
                            <OrderStatusChart data={statusCounts} /> 
                        )}
                    </div>
                </div>

                {/* --- Fila 3: Tablas de Stock y Top Productos --- */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                    <div className="bg-white p-6 rounded-lg shadow border border-gray-200">
                        <h2 className="text-xl font-semibold mb-4 text-red-600 flex items-center gap-2">
                            <FaExclamationTriangle /> Stock Bajo
                        </h2>
                        {loading ? (
                            <div className="text-gray-500">Cargando...</div>
                        ) : (
                            <LowStockTable products={lowStock} />
                        )}
                    </div>
                    <div className="bg-white p-6 rounded-lg shadow border border-gray-200">
                        <h2 className="text-xl font-semibold mb-4 text-yellow-600 flex items-center gap-2">
                            <FaStar className="text-yellow-500" /> Top 5 Productos
                        </h2>
                        {loading ? (
                            <div className="text-gray-500">Cargando...</div>
                        ) : (
                            <TopProductsList products={topProducts} />
                        )}
                    </div>
                </div>

                {/* --- Fila 4: Paneles de Gestión --- */}
                <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-8">
                    <h2 className="text-2xl font-bold text-center text-gray-900 mb-8">Paneles de Gestión</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"> {/* Ajustado a 4 columnas */}
                        <Link
                            to="/admin/ProductosPanel"
                            className="block p-6 bg-pink-50 border border-pink-200 rounded-lg hover:bg-pink-100 transition shadow-sm"
                        >
                            <h3 className="text-lg font-semibold text-rose-500">Gestionar Productos</h3>
                            <p className="text-sm text-rose-400 mt-1">Agregar, editar y eliminar productos</p>
                        </Link>

                        <Link
                            to="/admin/UsuariosPanel"
                            className="block p-6 bg-pink-50 border border-pink-200 rounded-lg hover:bg-pink-100 transition shadow-sm"
                        >
                            <h3 className="text-lg font-semibold text-rose-500">Gestionar Usuarios</h3>
                            <p className="text-sm text-rose-400 mt-1">Ver y administrar roles de usuarios</p>
                        </Link>

                        <Link
                            to="/admin/PedidosPanel"
                            className="block p-6 bg-pink-50 border border-pink-200 rounded-lg hover:bg-pink-100 transition shadow-sm"
                        >
                            <h3 className="text-lg font-semibold text-rose-500">Gestionar Pedidos</h3>
                            <p className="text-sm text-rose-400 mt-1">Ver pedidos y actualizar estados</p>
                        </Link>

                        <Link
                            to="/admin/ProveedoresPanel"
                            className="block p-6 bg-pink-50 border border-pink-200 rounded-lg hover:bg-pink-100 transition shadow-sm"
                        >
                            <h3 className="text-lg font-semibold text-rose-500">Gestionar Proveedores</h3>
                            <p className="text-sm text-rose-400 mt-1">Ver y administrar proveedores</p>
                        </Link>
                    </div>
                </div>

                {error && <div className="mt-4 text-center text-red-600">{error}</div>}
            </main>

            <Footer />
        </div>
    );
};

export default Dashboard;