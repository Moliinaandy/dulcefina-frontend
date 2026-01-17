// src/components/admin/dashboard/SalesChart.jsx
import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export default function SalesChart({ data }) {
const formattedData = data.map(item => {
        const [year, month, day] = item.date.split('-');
        
        return {
            ...item,
            fecha: `${day}/${month}` 
        };
    });

    return (
        <ResponsiveContainer width="100%" height={300}>
            <LineChart data={formattedData} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                <XAxis dataKey="fecha" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} tickFormatter={(value) => `S/ ${value}`} />
                <Tooltip formatter={(value) => [`S/ ${value.toFixed(2)}`, "Ventas"]} />
                <Legend wrapperStyle={{ fontSize: '14px' }}/>
                <Line type="monotone" dataKey="total" stroke="#f43f5e" strokeWidth={2} activeDot={{ r: 6 }} name="Ventas Diarias" />
            </LineChart>
        </ResponsiveContainer>
    );
}