import React, { useEffect, useState } from 'react';
import SupplierForm from '../../components/admin/SupplierForm';
import SupplierList from '../../components/admin/SupplierList';
import Header from '../../components/public/Header';
import Footer from '../../components/public/Footer';
import { supplierService } from '../../services/supplierService';
import toast from 'react-hot-toast';

export default function ProveedoresPanel() {
  const [suppliers, setSuppliers] = useState([]);
  const [selectedSupplier, setSelectedSupplier] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadSuppliers = () => {
    setLoading(true);
    supplierService.listAll()
      .then(res => {
        setSuppliers(res.data || []);
      })
      .catch(err => {
        console.error('Error cargando proveedores (admin):', err);
        setError('No se pudieron cargar los proveedores');
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadSuppliers();
  }, []);

  const handleEdit = (supplier) => {
    setSelectedSupplier(supplier);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = (supplierId) => {
    supplierService.remove(supplierId)
      .then(() => loadSuppliers())
      .catch(err => {
        console.error('Error eliminando proveedor', err);
        toast.error('No se pudo eliminar el proveedor.');
      });
  };

  const handleSaved = () => {
    setSelectedSupplier(null);
    loadSuppliers();
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-gray-700">
      <Header />

      <main className="container mx-auto px-4 md:px-8 py-8">
        <h1 className="text-2xl font-bold text-center text-gray-800 mb-6">Panel de Proveedores (Admin)</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1">
            <SupplierForm 
              supplier={selectedSupplier} 
              onSaved={handleSaved} 
              onCancel={() => setSelectedSupplier(null)} 
            />
          </div>

          <div className="lg:col-span-2">
            <SupplierList
              suppliers={suppliers}
              loading={loading}
              onEdit={handleEdit}
              onDelete={handleDelete}
              onRefresh={loadSuppliers}
            />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}