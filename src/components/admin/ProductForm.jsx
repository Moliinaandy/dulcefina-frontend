// src/components/admin/ProductForm.jsx
import React, { useEffect, useState } from 'react';
import { productService } from '../../services/productService';
import { supplierService } from '../../services/supplierService';
import api from '../../services/api';
import ImageUploader from '../public/ImageUploader';
import toast from 'react-hot-toast';

const empty = {
  name: '',
  slug: '',
  shortDescription: '',
  description: '',
  priceBase: '',
  timeProductionEstMin: '',
  stock: '',
  minStock: '',
  isActive: true,
  categoryId: 1,
  supplierId: '',
};

export default function ProductForm({ product, onSaved, onCancel }) {
  const [form, setForm] = useState(empty);
  const [saving, setSaving] = useState(false);
  const [images, setImages] = useState([]);
  const [suppliers, setSuppliers] = useState([]);

  useEffect(() => {
    supplierService.listAll()
      .then(res => setSuppliers(res.data || []))
      .catch(err => console.error("Error cargando proveedores", err));
  }, []);

  useEffect(() => {
    if (product) {
      setForm({
        name: product.name || '',
        slug: product.slug || '',
        shortDescription: product.shortDescription || '',
        description: product.description || '',
        priceBase: product.priceBase ?? '',
        timeProductionEstMin: product.timeProductionEstMin ?? '',
        stock: product.stock ?? '',
        minStock: product.minStock ?? '',
        isActive: product.isActive ?? true,
        categoryId: product.category?.categoryId || 1,
        supplierId: product.supplier?.supplierId || '',
      });

      if (product.productId) {
        api.get(`/products/${product.productId}/images`)
          .then(res => setImages(res.data || []))
          .catch(err => console.error('Error cargando imágenes:', err));
      }
    } else {
      setForm(empty);
      setImages([]);
    }
  }, [product]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    if (!form.name || !form.slug || !form.priceBase) {
      toast.error('Nombre, slug y precio son obligatorios');
      setSaving(false);
      return;
    }

    const payload = {
      name: form.name,
      slug: form.slug,
      shortDescription: form.shortDescription,
      description: form.description,
      priceBase: parseFloat(form.priceBase),
      timeProductionEstMin: parseInt(form.timeProductionEstMin || 0),
      stock: parseInt(form.stock || 0),
      minStock: parseInt(form.minStock || 0),
      isActive: form.isActive,
      category: { categoryId: parseInt(form.categoryId) },
      supplier: form.supplierId ? { supplierId: parseInt(form.supplierId) } : null
    };

    try {
      if (product && product.productId) {
        const res = await productService.update(product.productId, payload);
        onSaved && onSaved(res.data);
      } else {
        const res = await productService.create(payload);
        onSaved && onSaved(res.data);
      }
      setForm(empty);
      setImages([]);
    } catch (err) {
      console.error('Error guardando producto', err);
      toast.error('Error al guardar producto. Revisa consola.');
    } finally {
      setSaving(false);
    }
  };

  const handleImageUploaded = (img) => {
    setImages(prev => [img, ...prev]);
  };

  const handleDeleteImage = async (imageId) => {
    if (!window.confirm('¿Eliminar esta imagen?')) return;
    try {
      await api.delete(`/products/${product.productId}/images/${imageId}`);
      setImages(prev => prev.filter(i => i.imageId !== imageId));
    } catch (err) {
      console.error('Error eliminando imagen', err);
      toast.error('No se pudo eliminar la imagen.');
    }
  };

  return (
    <div className="bg-white border rounded-lg p-4 shadow-sm">
      <h2 className="text-lg font-semibold mb-4">
        {product ? 'Editar producto' : 'Nuevo producto'}
      </h2>

      <form onSubmit={handleSubmit} className="space-y-3">
        <div>
          <label className="block text-sm font-medium">Nombre</label>
          <input name="name" value={form.name} onChange={handleChange}
            className="mt-1 block w-full border rounded px-3 py-2" />
        </div>
        <div>

          <label className="block text-sm font-medium">Slug</label>
          <input name="slug" value={form.slug} onChange={handleChange}
            className="mt-1 block w-full border rounded px-3 py-2" />
        </div>

        <div>
          <label className="block text-sm font-medium">Descripción corta</label>
          <input name="shortDescription" value={form.shortDescription} onChange={handleChange}
                 className="mt-1 block w-full border rounded px-3 py-2" />
        </div>

        <div>
          <label className="block text-sm font-medium">Precio base (S/)</label>
          <input name="priceBase" type="number" step="0.01"
                 value={form.priceBase} onChange={handleChange}
                 className="mt-1 block w-full border rounded px-3 py-2" />
        </div>

        <div>
          <label className="block text-sm font-medium">Tiempo producción (min)</label>
          <input name="timeProductionEstMin" type="number"
                 value={form.timeProductionEstMin} onChange={handleChange}
                 className="mt-1 block w-full border rounded px-3 py-2" />
        </div>

        <div>
          <label className="block text-sm font-medium">Stock</label>
          <input name="stock" type="number"
                 value={form.stock} onChange={handleChange}
                 className="mt-1 block w-full border rounded px-3 py-2" />
        </div>

        <div>
          <label className="block text-sm font-medium">Stock mínimo</label>
          <input name="minStock" type="number"
                 value={form.minStock} onChange={handleChange}
                 className="mt-1 block w-full border rounded px-3 py-2" />
        </div>

        <div>
          <label className="block text-sm font-medium">Categoría</label>
          <select name="categoryId" value={form.categoryId} onChange={handleChange}
            className="mt-1 block w-full border rounded px-3 py-2 bg-white">
            <option value={1}>Tortas</option>
            <option value={2}>Factory</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium">Proveedor</label>
          <select
            name="supplierId"
            value={form.supplierId || ''}
            onChange={handleChange}
            className="mt-1 block w-full border rounded px-3 py-2 bg-white"
          >
            <option value="">[Sin Proveedor]</option>
            {suppliers.map(s => (
              <option key={s.supplierId} value={s.supplierId}>
                {s.name}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-3">
          <input type="checkbox" name="isActive" checked={form.isActive} onChange={handleChange} />
          <label className="text-sm">Activo</label>
        </div>

        <div className="flex gap-2 mt-4">
          <button type="submit" disabled={saving}
            className="px-4 py-2 bg-rose-500 text-white rounded disabled:opacity-60">
            {saving ? 'Guardando...' : (product ? 'Actualizar' : 'Crear')}
          </button>
          {product && (
            <button type="button" onClick={() => onCancel && onCancel()}
              className="px-4 py-2 border rounded">
              Cancelar
            </button>
          )}
        </div>
      </form>

      {product && product.productId && (
        <div className="mt-6">
          <h3 className="text-md font-semibold mb-2">Imágenes</h3>
          <ImageUploader productId={product.productId} onUploaded={handleImageUploaded} />
          <div className="grid grid-cols-2 gap-2 mt-4">
            {images.map(img => (
              <div key={img.imageId} className="border rounded overflow-hidden relative">
                <img src={img.url} alt={img.altText || ''} className="w-full h-32 object-cover" />
                <button onClick={() => handleDeleteImage(img.imageId)}
                  className="absolute top-1 right-1 bg-red-500 text-white px-2 py-1 rounded text-xs">
                  X
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}