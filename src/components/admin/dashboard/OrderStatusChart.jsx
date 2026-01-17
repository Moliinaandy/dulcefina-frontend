import React from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const COLORS = {
    'PENDIENTE': '#facc15',   
    'EN PREPARACIÓN': '#3b82f6', 
    'ENVIADO': '#10b981',   
    'CANCELADO': '#ef4444',      
    'COMPLETADO': '#6b7280'      
};

const DEFAULT_COLOR = '#9ca3af'; 

export default function OrderStatusChart({ data }) {
    if (!data || data.length === 0) {
        return (
            <div className="h-[300px] flex items-center justify-center text-gray-400 text-sm">
                No hay pedidos activos para mostrar.
            </div>
        );
    }

    const chartData = data.map(item => ({
        name: item.status
            .toLowerCase()
            .split(' ')
            .map(word => word.charAt(0).toUpperCase() + word.slice(1))
            .join(' '), 
        value: item.count,
        originalStatus: item.status 
    }));

    return (
        <ResponsiveContainer width="100%" height={300}>
            <PieChart>
                <Pie
                    data={chartData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60} 
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                >
                    {chartData.map((entry, index) => (
                        <Cell 
                            key={`cell-${index}`} 
                            fill={COLORS[entry.originalStatus] || DEFAULT_COLOR} 
                        />
                    ))}
                </Pie>
                <Tooltip 
                    formatter={(value, name) => [`${value} pedidos`, name]}
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 2px 8px rgba(0,0,0,0.15)' }}
                />
                <Legend 
                    verticalAlign="bottom" 
                    height={36} 
                    iconType="circle"
                />
            </PieChart>
        </ResponsiveContainer>
    );
}