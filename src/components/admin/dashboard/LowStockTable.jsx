// src/components/admin/dashboard/LowStockTable.jsx
import React from 'react';

export default function LowStockTable({ products }) {
    if (!products || products.length === 0) {
        return <p className="text-sm text-gray-500">¡Todo el stock está bien!</p>;
    }
    return (
        <div className="overflow-y-auto max-h-60"> {/* Limita altura y permite scroll */}
            <table className="min-w-full divide-y divide-gray-200 text-sm">
                <thead className="bg-gray-50 sticky top-0">
                    <tr>
                        <th className="px-4 py-2 text-left font-medium text-gray-500 uppercase">Producto</th>
                        <th className="px-4 py-2 text-right font-medium text-gray-500 uppercase">Actual</th>
                        <th className="px-4 py-2 text-right font-medium text-gray-500 uppercase">Mínimo</th>
                    </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                    {products.map(p => (
                        <tr key={p.productId} className="hover:bg-gray-50">
                            <td className="px-4 py-2 font-medium text-gray-900">{p.name}</td>
                            <td className="px-4 py-2 text-right text-red-600 font-bold">{p.stock}</td>
                            <td className="px-4 py-2 text-right text-gray-500">{p.minStock}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}