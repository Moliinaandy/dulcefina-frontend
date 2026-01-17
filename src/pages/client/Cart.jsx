import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FaTrash } from 'react-icons/fa';
import Header from '../../components/public/Header';
import Footer from '../../components/public/Footer';
import { useCart } from '../../context/CartContext';

const RenderCustomization = ({ customization }) => {
  if (!customization) return null;
  try {
    const options = JSON.parse(customization);
    const entries = Object.entries(options); 
    
    if (entries.length === 0) return null;

    return (
      <div className="text-xs text-gray-500 mt-1 space-y-0.5">
        {entries.map(([key, value]) => (
          <p key={key}>
            <span className="capitalize font-medium">{key}:</span> {String(value)}
          </p>
        ))}
      </div>
    );
  } catch (e) {
    console.error("Error al parsear JSON de personalización:", e);
    return <p className="text-xs text-red-500">Error en opciones</p>;
  }
};


const Cart = () => {
  const { cart, loading, error, removeItem, updateQty } = useCart();
  const navigate = useNavigate();

  const total = cart?.items ? cart.items.reduce((sum, item) => sum + item.subtotal, 0) : 0;

  const handleBuy = () => {
    if (!cart || !cart.items || cart.items.length === 0) return;
    navigate('/checkout');
  };

  const renderContent = () => {
    if (loading) {
      return <p className="text-center text-gray-500">Cargando carrito...</p>;
    }
    if (error) {
      return <p className="text-center text-red-500">{error}</p>;
    }
    if (!cart || !cart.items || cart.items.length === 0) {
      return <p className="text-center text-gray-500">Tu carrito está vacío</p>;
    }

    return (
      <>
        <div className="space-y-4">
          {cart.items.map(item => {

            const productExists = item.product;
            const itemImage = (productExists && item.product.images && item.product.images.length > 0)
              ? item.product.images[0].url
              : '/src/components/public/images/placeholder.jpg';

            const itemName = productExists ? item.product.name : "Producto no disponible";

            return (
              <div key={item.cartItemId} className="flex items-center justify-between border-b pb-4">
                <div className="flex items-center space-x-4">
                  <img src={itemImage} alt={itemName} className="w-16 h-16 object-cover rounded" />
                  <div>
                    <h3 className="text-lg font-medium">{itemName}</h3>
                    <p className="text-gray-500">S/ {item.unitPrice.toFixed(2)}</p>
                    <RenderCustomization customization={item.customization} />
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => updateQty(item.cartItemId, item.quantity - 1)}
                    className="px-2 py-1 bg-gray-200 rounded"
                  > - </button>
                  <span>{item.quantity}</span>
                  <button
                    onClick={() => updateQty(item.cartItemId, item.quantity + 1)}
                    className="px-2 py-1 bg-gray-200 rounded"
                  > + </button>
                  <button
                    onClick={() => removeItem(item.cartItemId)}
                    className="text-red-500 hover:text-red-700"
                  >
                    <FaTrash />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
        <div className="mt-8 flex justify-between items-center">
          <p className="text-xl font-bold">Total: S/ {total.toFixed(2)}</p>
          <button
            onClick={handleBuy}
            className="px-6 py-2 bg-rose-500 text-white rounded hover:bg-rose-600"
          >
            Continuar Compra
          </button>
        </div>
      </>
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 text-gray-700">
      <Header />
      <div className="w-full flex-grow">
        <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-lg border border-gray-200 p-8 my-8">
          <h2 className="text-2xl font-bold text-center text-gray-900 mb-8">Carrito de Compras</h2>
          {renderContent()}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Cart;