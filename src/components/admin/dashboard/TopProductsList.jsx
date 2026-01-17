import React from 'react';
import { FaTrophy } from 'react-icons/fa';

export default function TopProductsList({ products }) {
    if (!products || products.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center h-full py-8 text-gray-400">
                <p>No hay ventas registradas este mes.</p>
            </div>
        );
    }

    return (
        <div className="overflow-hidden">
            <ul className="divide-y divide-gray-100">
                {products.map((product, index) => (
                    <li key={index} className="py-3 flex items-center justify-between hover:bg-gray-50 transition-colors rounded-md px-2">
                        <div className="flex items-center gap-3">
                            {/* Icono de medalla para los top 3 */}
                            <div className={`flex items-center justify-center w-8 h-8 rounded-full font-bold text-sm
                                ${index === 0 ? 'bg-yellow-100 text-yellow-600' : 
                                  index === 1 ? 'bg-gray-100 text-gray-600' : 
                                  index === 2 ? 'bg-orange-100 text-orange-600' : 'bg-white text-gray-400 border'}`}>
                                {index < 3 ? <FaTrophy size={14} /> : index + 1}
                            </div>
                            
                            <div className="flex flex-col">
                                <span className="text-sm font-medium text-gray-800">
                                    {product.productName}
                                </span>
                                {/* Barra de progreso visual basada en la cantidad relativa al primero */}
                                <div className="w-24 h-1.5 bg-gray-100 rounded-full mt-1 overflow-hidden">
                                    <div 
                                        className="h-full bg-rose-400 rounded-full"
                                        style={{ width: `${(product.totalQuantity / products[0].totalQuantity) * 100}%` }}
                                    ></div>
                                </div>
                            </div>
                        </div>
                        
                        <div className="text-right">
                            <span className="block text-sm font-bold text-gray-900">
                                {product.totalQuantity}
                            </span>
                            <span className="text-xs text-gray-500">vendidos</span>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
}