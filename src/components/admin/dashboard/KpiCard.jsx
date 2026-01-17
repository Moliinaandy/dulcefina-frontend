// src/components/admin/dashboard/KpiCard.jsx
import React from 'react';

export default function KpiCard({ title, value, icon, loading }) {
    return (
        <div className="bg-white p-5 rounded-lg shadow border border-gray-200">
            <div className="flex items-center justify-between">
                <div>
                    <p className="text-sm font-medium text-gray-500">{title}</p>
                    {loading ? (
                        <div className="mt-1 h-8 w-24 bg-gray-200 rounded animate-pulse"></div>
                    ) : (
                        <p className="text-2xl font-bold text-gray-900">{value}</p>
                    )}
                </div>
                <div className="text-3xl text-rose-400">
                    {icon}
                </div>
            </div>
        </div>
    );
}