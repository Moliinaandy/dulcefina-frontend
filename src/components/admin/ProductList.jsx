// src/components/admin/ProductList.jsx
import React, { useState } from 'react';
import ImageManager from './ImageManager';
import ConfirmModal from './ConfirmModal';

export default function ProductList({ products, loading, onEdit, onDelete, onRefresh }) {
  const [selectedForImages, setSelectedForImages] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState({ show: false, id: null });

  if (loading) {
    return <div className="p-6 text-center">Cargando productos...</div>;
  }
  const hasProducts = Array.isArray(products) && products.length > 0;

  return (
    <div className="space-y-4">
      {products.length === 0 && <div>No hay productos.</div>}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {products.map(prod => (
          <div key={prod.productId || prod.id || prod.slug} className="border rounded-lg overflow-hidden flex">
            <div className="w-40 h-40 bg-gray-50 flex items-center justify-center">
              <img
                src={ (prod.imageUrls && prod.imageUrls[0]) || (prod.images && prod.images[0]?.url) || '/src/components/public/images/placeholder.jpg' }
                alt={prod.name}
                className="object-cover w-full h-full"
              />
            </div>
            <div className="p-4 flex-1">
              <h3 className="font-semibold text-gray-800">{prod.name}</h3>
              <p className="text-sm text-gray-500">{prod.shortDescription}</p>
              <div className="mt-3 flex items-center justify-between">
                <div className="text-pink-500 font-semibold">S/ {Number(prod.priceBase).toFixed(2)}</div>
                <div className="flex items-center gap-2">
                  <button onClick={() => onEdit(prod)} className="px-3 py-1 border rounded text-sm">Editar</button>
                  <button onClick={() => setSelectedForImages(prod)} className="px-3 py-1 border rounded text-sm">Imágenes</button>
                  <button onClick={() => setConfirmDelete({ show: true, id: prod.productId })} className="px-3 py-1 bg-red-50 text-red-600 border rounded text-sm">Eliminar</button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {selectedForImages && (
        <div className="mt-6 bg-white border rounded p-4 shadow">
          <div className="flex justify-between items-center mb-4">
            <h4 className="font-semibold">Imágenes - {selectedForImages.name}</h4>
            <button className="text-sm text-gray-500" onClick={() => setSelectedForImages(null)}>Cerrar</button>
          </div>
          <ImageManager productId={selectedForImages.productId} onChange={() => onRefresh()} />
        </div>
      )}

      <ConfirmModal
        show={confirmDelete.show}
        title="Eliminar producto"
        message="¿Confirma que desea eliminar este producto?"
        onConfirm={() => { onDelete(confirmDelete.id); setConfirmDelete({ show:false, id:null }); }}
        onCancel={() => setConfirmDelete({ show:false, id:null })}
      />
    </div>
  );
}
