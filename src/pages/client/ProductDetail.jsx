// src/pages/client/ProductDetail.jsx

import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import Header from '../../components/public/Header';
import Footer from '../../components/public/Footer';
import { productService } from '../../services/productService';
import { useAuth } from '../../hooks/useAuth';
import { useCart } from '../../context/CartContext';
import { useFavorite } from '../../context/FavoriteContext';
import { FaHeart, FaRegHeart } from 'react-icons/fa';
import toast from 'react-hot-toast';

export default function ProductDetail() {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [mainImage, setMainImage] = useState('');

  const { identifier } = useParams();
  const navigate = useNavigate();
  const { user, isClient } = useAuth();
  const { addItem } = useCart();
  const { isFavorite, addFavorite, removeFavorite } = useFavorite();
  const [dedication, setDedication] = useState('');
  const [dedicationTarget, setDedicationTarget] = useState(null);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    productService.getById(identifier)
      .then(res => {
        if (!mounted) return;
        setProduct(res.data);

        if (res.data.imageUrls && res.data.imageUrls.length > 0) {
          setMainImage(res.data.imageUrls[0]);
        } else {
          setMainImage('/images/placeholder.png');
        }

      })
      .catch(err => {
        console.error('Error cargando el producto', err);
        setError('No se pudo encontrar el producto.');
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });

    return () => { mounted = false; };
  }, [identifier]);

  const handleAddToCart = async () => {
    if (!product) return;

    if (!user) {
      toast.error('Debes iniciar sesión para agregar productos al carrito.');
      navigate('/login');
      return;
    }

    let customizationData = {};
    let finalUnitPrice = null;
    const DEDICATION_COST = 5.00;

    if (product.category?.name === 'Tortas') {
      const hasDedicationText = dedication.trim() !== '';
      const hasDedicationTarget = dedicationTarget !== null;

      if (hasDedicationText || hasDedicationTarget) {

        finalUnitPrice = product.priceBase + DEDICATION_COST;

        customizationData.dedicatoria = hasDedicationText ? dedication.trim() : "Dedicatoria solicitada";
        if (hasDedicationTarget) {
          customizationData.para = dedicationTarget;
        }
        customizationData.costoAdicional = `S/ ${DEDICATION_COST.toFixed(2)}`;
      }
    }

    const customizationJson = Object.keys(customizationData).length > 0
      ? JSON.stringify(customizationData)
      : null;

    const request = {
      productId: product.productId,
      quantity: quantity,
      customization: customizationJson,
      unitPrice: finalUnitPrice
    };

    try {
      await addItem(request);
      toast.success(`${quantity} ${product.name} agregado(s) al carrito!`);
    } catch (err) {
      console.error("Error al agregar al carrito desde detalle:", err);
      toast.error('Hubo un error al agregar el producto. Inténtalo de nuevo.');
    }
  };

  const handleToggleFavorite = async () => {
    if (!user) {
      toast.error('Debes iniciar sesión para guardar favoritos.');
      return;
    }
    if (!product) return;

    const productId = product.productId;
    try {
      if (isFavorite(productId)) {
        await removeFavorite(productId);
        toast.success('Eliminado de favoritos', { icon: '💔' });
      } else {
        await addFavorite(productId);
        toast.success('Añadido a favoritos');
      }
    } catch (err) {
      console.error("Error toggling favorite:", err);
      toast.error('Hubo un error al actualizar tus favoritos.');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-rose-500"></div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen flex flex-col bg-white">
        <Header />
        <main className="flex-grow container mx-auto px-4 py-12 text-center">
          <h1 className="text-2xl font-bold text-red-500">{error || 'Producto no encontrado.'}</h1>
          <Link to="/tienda" className="mt-4 inline-block text-rose-500 hover:text-rose-700">
            &larr; Volver a la tienda
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  const isCurrentlyFavorite = product ? isFavorite(product.productId) : false;

  return (
    <div className="min-h-screen flex flex-col bg-white text-gray-700">
      <Header />

      <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col lg:flex-row gap-10">

          {/* Image Column */}
          <div className="w-full lg:w-1/2 flex flex-col-reverse sm:flex-row gap-4">
            {/* Thumbnails */}
            <div className="flex sm:flex-col gap-3 justify-center sm:justify-start">
              {product.imageUrls && product.imageUrls.map((url, index) => (
                <button
                  key={index} 
                  onClick={() => setMainImage(url)}
                  className={`w-16 h-16 rounded-lg overflow-hidden border-2 transition-all ${mainImage === url ? 'border-rose-500' : 'border-gray-200 hover:border-gray-400'
                    }`}
                >
                  <img src={url} alt={`${product.name} thumbnail ${index + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
              {/* Show placeholder if no images */}
              {(!product.imageUrls || product.imageUrls.length === 0) && (
                <div className="w-16 h-16 rounded-lg border-2 border-gray-200 flex items-center justify-center bg-gray-50">
                  <img src={mainImage} alt="Placeholder" className="w-full h-full object-cover rounded-lg" />
                </div>
              )}
            </div>

            {/* Main Image */}
            <div className="flex-1 bg-gray-100 rounded-lg overflow-hidden shadow-sm">
              <img
                src={mainImage}
                alt={product.name}
                className="w-full h-full object-cover aspect-square"
              />
            </div>
          </div>

          {/* Info Column */}
          <div className="w-full lg:w-1/2 flex flex-col">

            {product.category && (
              <span className="text-sm font-semibold text-rose-500 uppercase tracking-wide">{product.category.name}</span>
            )}
            <div className="flex items-center justify-between mt-1">
              <h1 className="text-4xl font-light text-gray-900 mt-1">{product.name}</h1>
              {isClient && (
                <button
                  onClick={handleToggleFavorite}
                  className={`p-2 rounded-full transition-colors duration-200 ${isCurrentlyFavorite ? 'text-red-500 bg-red-100 hover:bg-red-200' : 'text-gray-400 hover:text-red-500 hover:bg-red-50'}`}
                  title={isCurrentlyFavorite ? "Quitar de Favoritos" : "Agregar a Favoritos"}
                >
                  {isCurrentlyFavorite ? <FaHeart size={24} /> : <FaRegHeart size={24} />}
                </button>
              )}
            </div>

            <span className="text-3xl font-semibold text-gray-800 my-4">
              S/ {product.priceBase.toFixed(2)}
            </span>

            <p className="text-base text-gray-600 mb-4">
              {product.shortDescription}
            </p>

            <div className="text-sm text-gray-500 space-y-2 mb-6">
              <p>{product.description}</p>
            </div>

            {product.category?.name === 'Tortas' && (
              <div className="bg-gray-50 border p-4 rounded-md mb-6">
                <h4 className="font-semibold text-gray-800 mb-2">Dedicatoria (Opcional)</h4>

                {/* Textarea para el mensaje */}
                <textarea
                  value={dedication}
                  onChange={(e) => setDedication(e.target.value)}
                  placeholder="Escribe una dedicatoria..."
                  className="w-full p-2 border rounded-md"
                  rows="2"
                />

                {/* Checkboxes para el género */}
                <div className="flex gap-4 mt-2">
                  <label className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="dedicationTarget"
                      value="mujer"
                      checked={dedicationTarget === 'mujer'}
                      onChange={(e) => setDedicationTarget(e.target.value)}
                    />
                    Para mujer
                  </label>
                  <label className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="dedicationTarget"
                      value="hombre"
                      checked={dedicationTarget === 'hombre'}
                      onChange={(e) => setDedicationTarget(e.target.value)}
                    />
                    Para hombre
                  </label>
                </div>
              </div>
            )}

            {/* Actions: Quantity and Add to Cart */}
            <div className="flex items-center gap-4 mt-auto pt-4 border-t">
              {/* Quantity Selector */}
              <div className="flex border border-gray-300 rounded-lg">
                <button
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  className="px-4 py-2 text-lg font-bold hover:bg-gray-100 rounded-l-lg focus:outline-none"
                >
                  -
                </button>
                <input
                  type="number"
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))}
                  className="w-16 text-center border-l border-r border-gray-300 focus:outline-none"
                  min="1"
                />
                <button
                  onClick={() => setQuantity(q => q + 1)}
                  className="px-4 py-2 text-lg font-bold hover:bg-gray-100 rounded-r-lg focus:outline-none"
                >
                  +
                </button>
              </div>

              {/* Add to Cart Button */}
              <button
                onClick={handleAddToCart}
                className="flex-1 bg-rose-500 hover:bg-rose-600 text-white font-semibold py-3 px-6 rounded-lg shadow-md transition-all focus:outline-none focus:ring-2 focus:ring-rose-300"
              >
                Añadir al carrito
              </button>
            </div>

            {/* Production Time */}
            {product.timeProductionEstMin && (
              <div className="mt-4 text-xs text-gray-500 text-right">
                <span className="font-medium">Tiempo de elaboración:</span> ~{product.timeProductionEstMin} min.
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}