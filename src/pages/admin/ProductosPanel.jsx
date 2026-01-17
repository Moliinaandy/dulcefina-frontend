// src/pages/admin/ProductosPanel.jsx
import React, { useEffect, useState } from 'react';
import ProductForm from '../../components/admin/ProductForm';
import ProductList from '../../components/admin/ProductList';
import Header from '../../components/public/Header';
import Footer from '../../components/public/Footer';
import { productService } from '../../services/productService';
import toast from 'react-hot-toast';

export default function ProductosPanel() {
  const [products, setProducts] = useState([]);
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadProducts = () => {
    setLoading(true);
    productService.listAll()
      .then(res => {
        const productsArray = Array.isArray(res.data) 
            ? res.data 
            : (res.data.content || []); 

        setProducts(productsArray);
      })
      .catch(err => {
        console.error('Error cargando productos (admin):', err);
        setError('No se pudieron cargar los productos');
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const handleEdit = (product) => {
    setSelected(product);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = (productId) => {
    productService.remove(productId)
      .then(() => loadProducts())
      .catch(err => {
        console.error('Error eliminando producto', err);
        toast.error('No se pudo eliminar el producto.');
      });
  };

  const handleSaved = (savedProduct) => {
    setSelected(null);
    loadProducts();
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-gray-700">
      <Header />

      <main className="container mx-auto px-4 md:px-8 py-8">
        <h1 className="text-2xl font-bold text-center text-gray-800 mb-6">Panel de Productos (Admin)</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1">
            <ProductForm product={selected} onSaved={handleSaved} onCancel={() => setSelected(null)} />
          </div>

          <div className="lg:col-span-2">
            <ProductList
              products={products}
              loading={loading}
              onEdit={handleEdit}
              onDelete={handleDelete}
              onRefresh={loadProducts}
            />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
