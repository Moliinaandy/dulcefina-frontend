// src/components/public/ProductCard.jsx
import React from 'react';
import { Link, useNavigate }
from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { useCart } from '../../context/CartContext';
import { useFavorite } from '../../context/FavoriteContext';
import { FaHeart, FaRegHeart } from 'react-icons/fa';
import toast from 'react-hot-toast';

export default function ProductCard({ product }) {
  const { user, isClient } = useAuth();
  const { addItem } = useCart();

  const { isFavorite, addFavorite, removeFavorite } = useFavorite(); 

  const navigate = useNavigate();

  const name = product.name || product.title || 'Producto';
  const price = product.priceBase != null ? Number(product.priceBase) : (product.price ? Number(product.price.replace('S/ ', '')) : 0);
  const images = product.imageUrls || (product.images ? product.images.map(i => i.url) : []);
  const img = images && images.length > 0 ? images[0] : '/src/components/public/images/placeholder.jpg';

const addToCart = async () => {
    if (!user) {
      toast.error('Debes iniciar sesión para agregar productos al carrito.');
      return;
    }
    const request = {
      productId: product.productId,
      quantity: 1,
      customization: null,
      unitPrice: null 
    };
    try {
      await addItem(request);
      toast.success('Producto agregado al carrito');
    } catch (err) {
      console.error("Error al agregar al carrito:", err);
      toast.error('Hubo un error al agregar el producto.');
    }
  };

const handleToggleFavorite = async (e) => {
      e.preventDefault();
      e.stopPropagation();

      if (!user) {
          toast.error('Debes iniciar sesión para guardar favoritos.');
          return;
      }
      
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
           toast.error('Error al actualizar favoritos.');
      }
  };

  const isCurrentlyFavorite = isFavorite(product.productId);

  return (
    <article className="relative bg-white border border-gray-200 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden group">

      <Link to={`/product/${product.productId}`}>

        <div className="relative h-56 bg-gray-50 flex items-center justify-center overflow-hidden">
          
          {isClient && (
              <button
                  onClick={handleToggleFavorite}
                  className={`absolute top-2 right-2 z-10 p-2 rounded-full transition-all duration-300
                             opacity-0 group-hover:opacity-100 focus:opacity-100 /* Show on hover/focus */
                             ${isCurrentlyFavorite ? 'text-red-500 bg-white/80 hover:bg-red-100' : 'text-gray-400 bg-white/80 hover:text-red-500 hover:bg-red-50'}`}
                  title={isCurrentlyFavorite ? "Quitar de Favoritos" : "Agregar a Favoritos"}
              >
                  {isCurrentlyFavorite ? <FaHeart size={18}/> : <FaRegHeart size={18} />}
              </button>
          )}
          
          <img
            src={img}
            alt={name}
            className="object-cover h-full w-full transition-transform duration-300 group-hover:scale-105"
            loading="lazy"
          />
        </div> 


        {/* Product Info */}
        <div className="p-4 flex flex-col">
          <h3 className="text-base font-semibold text-gray-800 truncate">{name}</h3>
          
          {product.shortDescription && (
            <p className="text-xs text-gray-500 mt-1 line-clamp-2 h-8">{product.shortDescription}</p>
          )}

          {/* Price and Add to Cart Button */}
          <div className="mt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <span className="text-lg font-semibold text-gray-900 mb-2 sm:mb-0">
              S/ {price.toFixed(2)}
            </span>
            
            <button
              onClick={async (e) => {
                e.preventDefault(); 
                await addToCart();  
              }}
              className="text-xs bg-rose-400 text-white px-4 py-2 rounded-lg font-medium hover:bg-rose-500 transition-colors"
            >
              Agregar al carrito
            </button>
          </div>
        </div>
      </Link>
    </article>
  );
}