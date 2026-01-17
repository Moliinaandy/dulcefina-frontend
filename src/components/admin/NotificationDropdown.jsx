import React from 'react';
import { useNotification } from '../../context/NotificationContext';
import { FaBell, FaExclamationTriangle } from 'react-icons/fa';
import { Link } from 'react-router-dom';

export default function NotificationDropdown({ onClose }) {
  const { notifications, loading, markAllAsRead } = useNotification();

  const getIcon = (type) => {
    if (type === 'NEW_ORDER') {
      return <FaBell className="text-rose-500" />;
    }
    if (type === 'LOW_STOCK') {
      return <FaExclamationTriangle className="text-red-500" />;
    }
    return <FaBell className="text-gray-400" />;
  };

  const getLink = (type) => {
    if (type === 'NEW_ORDER') return '/admin/PedidosPanel';
    if (type === 'LOW_STOCK') return '/admin/ProductosPanel';
    return '/admin/dashboard';
  };

  return (
    <div className="absolute top-16 right-0 w-80 bg-white rounded-lg shadow-xl border border-gray-200 z-50">
      <div className="flex justify-between items-center p-3 border-b">
        <h3 className="font-semibold text-gray-800">Notificaciones</h3>
        {notifications.length > 0 && (
          <button
            onClick={markAllAsRead}
            className="text-xs text-rose-600 hover:underline"
          >
            Marcar todas como leídas
          </button>
        )}
      </div>

      <div className="max-h-96 overflow-y-auto">
        {loading && <p className="text-gray-500 text-sm p-4 text-center">Cargando...</p>}
        
        {!loading && notifications.length === 0 && (
          <p className="text-gray-500 text-sm p-8 text-center">No tienes notificaciones nuevas.</p>
        )}

        {!loading && notifications.map(notif => (
          <Link
            to={getLink(notif.type)}
            onClick={onClose}
            key={notif.id}
            className="flex items-start gap-3 p-3 hover:bg-gray-50 border-b"
          >
            <div className="mt-1">
              {getIcon(notif.type)}
            </div>
            <div>
              <p className="text-sm text-gray-700">{notif.message}</p>
              <span className="text-xs text-gray-400">
                {new Date(notif.timestamp).toLocaleString('es-ES', { short: 'short' })}
              </span>
            </div>
          </Link>
        ))}
      </div>

      <div className="text-center p-2 bg-gray-50 border-t">
        <Link 
          to="/admin/dashboard" 
          onClick={onClose} 
          className="text-sm font-medium text-rose-600 hover:underline"
        >
          Ver todas las alertas
        </Link>
      </div>
    </div>
  );
}