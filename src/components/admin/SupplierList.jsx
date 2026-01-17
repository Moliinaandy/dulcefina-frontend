import React from 'react';
import { FaEdit, FaTrash, FaSync } from 'react-icons/fa';

export default function SupplierList({ suppliers, loading, onEdit, onDelete, onRefresh }) {
  
  const handleDelete = (supplier) => {
    if (window.confirm(`¿Estás seguro de que quieres eliminar a ${supplier.name}?`)) {
      onDelete(supplier.supplierId);
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg border border-gray-200">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold text-gray-800">Proveedores</h2>
        <button
          onClick={onRefresh}
          className="p-2 text-gray-500 hover:text-blue-500 transition-colors"
          title="Refrescar lista"
        >
          <FaSync />
        </button>
      </div>

      {loading && <div className="text-center py-4">Cargando proveedores...</div>}

      {!loading && suppliers.length === 0 && (
        <div className="text-center py-4 text-gray-500">No se encontraron proveedores.</div>
      )}

      {!loading && suppliers.length > 0 && (
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Nombre</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Contacto</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Teléfono</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Acciones</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {suppliers.map(supplier => (
                <tr key={supplier.supplierId}>
                  <td className="px-4 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{supplier.name}</td>
                  <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-600">{supplier.email}</td>
                  <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-600">{supplier.contactPerson || '-'}</td>
                  <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-600">{supplier.phone || '-'}</td>
                  <td className="px-4 py-4 whitespace-nowrap text-sm font-medium space-x-3">
                    <button
                      onClick={() => onEdit(supplier)}
                      className="text-indigo-600 hover:text-indigo-900"
                      title="Editar"
                    >
                      <FaEdit />
                    </button>
                    <button
                      onClick={() => handleDelete(supplier)}
                      className="text-red-600 hover:text-red-900"
                      title="Eliminar"
                    >
                      <FaTrash />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}