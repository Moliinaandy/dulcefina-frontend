// src/components/admin/OrderEditForm.jsx
import React, { useState, useEffect } from 'react';
import { orderService } from '../../services/orderService';

export default function OrderEditForm({ order, onSaved, onCancel }) {
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const orderStatuses = ["PENDIENTE", "EN PREPARACIÓN", "ENVIADO", "COMPLETADO", "CANCELADO"];

  useEffect(() => {
    if (order) {
      setStatus(order.status);
      setError(null);
    } else {
      setStatus('');
    }
  }, [order]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!order) return; 

    setLoading(true);
    setError(null);

    const statusRequest = { status };

    orderService.updateStatus(order.orderId, statusRequest)
      .then(updatedOrder => {
        setLoading(false);
        onSaved(updatedOrder);
      })
      .catch(err => {
        console.error('Error actualizando estado:', err);
        setLoading(false);
        setError('No se pudo actualizar el estado.');
      });
  };

  if (!order) {
    return (
      <div className="bg-white p-6 rounded-lg shadow-lg border border-gray-200 h-full">
        <h2 className="text-xl font-bold text-gray-800 mb-4">Detalle del Pedido</h2>
        <p className="text-gray-500">Selecciona un pedido de la lista para ver sus detalles y editar su estado.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-lg border border-gray-200">
      <h2 className="text-xl font-bold text-gray-800 mb-4">Pedido #{order.orderId}</h2>
      
      {/* --- Detalles (Solo Lectura) --- */}
      <div className="space-y-3 mb-6">
        <div>
          <strong className="text-sm text-gray-500">Cliente:</strong>
          <p className="text-gray-900">{order.customerName}</p>
        </div>
        <div>
          <strong className="text-sm text-gray-500">Fecha:</strong>
          <p className="text-gray-900">{new Date(order.createdAt).toLocaleString()}</p>
        </div>
        <div>
          <strong className="text-sm text-gray-500">Dirección:</strong>
          <p className="text-gray-900">{order.shippingAddress}</p>
        </div>
        <div>
          <strong className="text-sm text-gray-500">Teléfono:</strong>
          <p className="text-gray-900">{order.customerPhone}</p>
        </div>
        <div>
          <strong className="text-sm text-gray-500">Items:</strong>
          <ul className="list-disc list-inside text-sm text-gray-900 pl-2">
            {order.items.map(item => (
              <li key={item.orderItemId}>
                {item.quantity}x {item.productName} (S/ {item.unitPrice.toFixed(2)} c/u)
                {item.customization && <span className="text-xs text-blue-500"> (Personalizado)</span>}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <strong className="text-sm text-gray-500">Total:</strong>
          <p className="text-xl font-bold text-rose-500">S/ {order.totalPrice.toFixed(2)}</p>
        </div>
      </div>
      
      {/* --- Campo Editable (Estado) --- */}
      <div className="mb-4">
        <label htmlFor="status" className="block text-sm font-medium text-gray-700">Actualizar Estado</label>
        <select
          id="status"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm"
        >
          {orderStatuses.map(s => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </div>

      {error && <p className="text-red-500 text-sm mb-2">{error}</p>}

      <div className="flex gap-4">
        <button 
          type="submit" 
          disabled={loading}
          className="flex-1 bg-rose-500 hover:bg-rose-600 text-white font-semibold py-2 px-4 rounded disabled:opacity-50"
        >
          {loading ? 'Actualizando...' : 'Actualizar Estado'}
        </button>
        <button 
          type="button" 
          onClick={onCancel}
          className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-2 px-4 rounded"
        >
          Cancelar
        </button>
      </div>
    </form>
  );
}