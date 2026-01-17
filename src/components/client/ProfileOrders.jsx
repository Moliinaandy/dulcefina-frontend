// src/components/client/ProfileOrders.jsx
import React, { useState, useEffect, Fragment } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { orderService } from '../../services/orderService';
import { Link } from 'react-router-dom';
import { FaCheck } from 'react-icons/fa';

const OrderTracker = ({ status }) => {
  const steps = ["Pendiente", "En Preparación", "Enviado", "Completado"];

  let currentStepIndex = 0;
  if (status === "EN PREPARACIÓN") currentStepIndex = 1;
  else if (status === "ENVIADO") currentStepIndex = 2;
  else if (status === "COMPLETADO") currentStepIndex = 3;

  if (status === "CANCELADO") {
    return (
      <div className="pt-4 mt-4 border-t text-center">
        <h4 className="font-semibold text-lg text-red-600">Pedido Cancelado</h4>
        <p className="text-sm text-gray-500">Este pedido fue cancelado.</p>
      </div>
    );
  }

  return (
    <div className="pt-5 mt-4 border-t">
      <div className="flex items-start">
        {steps.map((step, index) => {
          const isStepCompleted = index < currentStepIndex;
          const isStepCurrent = index === currentStepIndex;
          const isStepActive = index <= currentStepIndex;
          const isLastStep = index === steps.length - 1;

          return (
            <Fragment key={step}>
              {/* Contenedor del Círculo y Texto */}
              <div className="flex flex-col items-center w-20">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                    isStepActive ? "bg-rose-500" : "bg-gray-300"
                  }`}
                >
                  {isStepCompleted ? (
                    <FaCheck className="w-4 h-4 text-white" />
                  ) : isStepCurrent ? (
                    <div className="w-3 h-3 bg-white rounded-full" />
                  ) : null}
                </div>
                <p className={`mt-2 text-xs text-center font-medium ${
                  isStepActive ? "text-rose-600" : "text-gray-500"
                }`}>
                  {step}
                </p>
              </div>

              {!isLastStep && (
                <div className={`flex-1 h-1.5 mt-3.5 transition-colors ${
                  isStepCompleted ? "bg-rose-500" : "bg-gray-300"
                }`} />
              )}
            </Fragment>
          );
        })}
      </div>
    </div>
  );
};

export default function ProfileOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { user } = useAuth();

  useEffect(() => {
    if (user) {
      setLoading(true);
      orderService.getMyOrders(user.userId)
        .then(res => {
          setOrders(res.data);
        })
        .catch(err => {
          console.error("Error cargando pedidos:", err);
          setError("No se pudieron cargar tus pedidos.");
        })
        .finally(() => {
          setLoading(false);
        });
    }
  }, [user]);

  const renderContent = () => {
    if (loading) {
      return <div className="text-center text-gray-500">Cargando tus pedidos...</div>;
    }
    if (error) {
      return <div className="text-center text-red-500">{error}</div>;
    }
    if (orders.length === 0) {
      return (
        <div className="text-center text-gray-500">
          <p>Aún no tienes pedidos.</p>
          <Link to="/tienda" className="text-rose-500 hover:underline mt-2 inline-block">
            ¡Empieza a comprar!
          </Link>
        </div>
      );
    }
    
    return (
      <div className="space-y-4">
        {orders.map(order => (
          <div key={order.orderId} className="bg-white p-4 rounded-lg shadow-md border border-gray-200">
            <div className="pb-2 mb-2 border-b">
              <div>
                <span className="font-bold text-gray-800">Pedido #{order.orderId}</span>
                <p className="text-sm text-gray-500">
                  Realizado el: {new Date(order.createdAt).toLocaleDateString()}
                </p>
              </div>
            </div>
            
            <div className="mb-2">
              {order.items.map(item => (
                <div key={item.orderItemId} className="flex justify-between items-center text-sm py-1">
                  <span className="text-gray-700">{item.productName} x {item.quantity}</span>
                  <span className="text-gray-900">S/ {item.subtotal.toFixed(2)}</span>
                </div>
              ))}
            </div>
            
            <div className="flex justify-between items-center pt-2 mt-2 border-t">
              <span className="font-bold text-gray-800">Total del Pedido:</span>
              <span className="font-bold text-xl text-rose-500">S/ {order.totalPrice.toFixed(2)}</span>
            </div>

            <div className="text-sm text-gray-500 mt-2">
              <p><strong>Enviar a:</strong> {order.customerName}</p>
              <p>{order.shippingAddress}</p>
            </div>
            <OrderTracker status={order.status} />
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-8">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-rose-400">Mis Pedidos</h2>
        <p className="text-gray-500">Revisa el historial de tus compras.</p>
      </div>
      {renderContent()}
    </div>
  );
}