// src/components/admin/ImageManager.jsx
import React, { useEffect, useState } from 'react';
import api from '../../services/api'; // axios
import ImageUploader from '../public/ImageUploader';
import toast from 'react-hot-toast';

export default function ImageManager({ productId, onChange }) {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = () => {
    setLoading(true);
    api.get(`/products/${productId}/images`)
      .then(res => setImages(res.data || []))
      .catch(err => console.error('Error cargando imagenes', err))
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, [productId]);

  const handleUploaded = (img) => {
    // img es el objeto ProductImage devuelto por el backend
    setImages(prev => [img, ...prev]);
    onChange && onChange();
  };

  const handleDelete = (imageId) => {
    if (!confirm('Eliminar imagen?')) return;
    api.delete(`/products/${productId}/images/${imageId}`)
      .then(() => load())
      .catch(err => {
        console.error('Error eliminando imagen', err);
        toast.error('No se pudo eliminar la imagen');
      });
  };

  return (
    <div>
      <div className="mb-4">
        <ImageUploader productId={productId} onUploaded={handleUploaded} />
      </div>

      {loading && <div>Cargando imágenes...</div>}

      {!loading && images.length === 0 && <div>No hay imágenes.</div>}

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {images.map(img => (
          <div key={img.imageId} className="border rounded overflow-hidden">
            <img src={img.url} alt={img.altText || ''} className="w-full h-32 object-cover" />
            <div className="p-2 flex justify-between items-center text-sm">
              <div>{img.altText || '—'}</div>
              <button onClick={() => handleDelete(img.imageId)} className="text-red-600">Eliminar</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
