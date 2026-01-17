// src/components/admin/OrderList.jsx
import React from 'react';
import { FaEdit, FaSync } from 'react-icons/fa';

export default function OrderList({ orders, loading, onEdit, onRefresh }) {
  return (
    <div className="bg-white p-6 rounded-lg shadow-lg border border-gray-200">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold text-gray-800">Lista de Pedidos</h2>
        <button
          onClick={onRefresh}
          className="p-2 text-gray-500 hover:text-blue-500 transition-colors"
          title="Refrescar lista"
        >
          <FaSync />
        </button>
      </div>

      {loading && <div className="text-center py-4">Cargando pedidos...</div>}

      {!loading && orders.length === 0 && (
        <div className="text-center py-4 text-gray-500">No se encontraron pedidos.</div>
      )}

      {!loading && orders.length > 0 && (
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Fecha</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Cliente</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Estado</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Acción</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {orders.map(order => (
                <tr key={order.orderId}>
                  <td className="px-4 py-4 whitespace-nowrap text-sm font-medium text-gray-900">#{order.orderId}</td>
                  <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-600">
                    {new Date(order.createdAt).toLocaleString()}
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-600">{order.customerName}</td>
                  <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-600">S/ {order.totalPrice.toFixed(2)}</td>
                  <td className="px-4 py-4 whitespace-nowrap">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                      order.status === 'CANCELADO' ? 'bg-red-100 text-red-800' :
                      order.status === 'COMPLETADO' ? 'bg-green-100 text-green-800' :
                      order.status === 'PENDIENTE' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-blue-100 text-blue-800'
                    }`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap text-sm font-medium">
                    <button
                      onClick={() => onEdit(order)}
                      className="text-indigo-600 hover:text-indigo-900"
                      title="Editar Estado"
                    >
                      <FaEdit />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}