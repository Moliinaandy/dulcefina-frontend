// src/pages/admin/PedidosPanel.jsx
import React, { useEffect, useState } from 'react';
import OrderEditForm from '../../components/admin/OrderEditForm';
import OrderList from '../../components/admin/OrderList';
import Header from '../../components/public/Header';
import Footer from '../../components/public/Footer';
import { orderService } from '../../services/orderService';

export default function PedidosPanel() {
  const [orders, setOrders] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadOrders = () => {
    setLoading(true);
    orderService.getAllOrders()
      .then(res => {
        setOrders(res.data || []);
      })
      .catch(err => {
        console.error('Error cargando pedidos (admin):', err);
        setError('No se pudieron cargar los pedidos');
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const handleEdit = (order) => {
    setSelectedOrder(order);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSaved = (savedOrder) => {
    setSelectedOrder(null);
    loadOrders();
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-gray-700">
      <Header />

      <main className="container mx-auto px-4 md:px-8 py-8">
        <h1 className="text-2xl font-bold text-center text-gray-800 mb-6">Panel de Pedidos (Admin)</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1">
            <OrderEditForm 
              order={selectedOrder} 
              onSaved={handleSaved} 
              onCancel={() => setSelectedOrder(null)} 
            />
          </div>
          <div className="lg:col-span-2">
            <OrderList
              orders={orders}
              loading={loading}
              onEdit={handleEdit}
              onRefresh={loadOrders}
            />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}