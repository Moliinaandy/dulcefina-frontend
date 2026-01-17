// src/components/client/ProfileSidebar.jsx
import React from 'react';
import { FaUser, FaBox } from 'react-icons/fa';
import { useAuth } from '../../hooks/useAuth';

export default function ProfileSidebar({ activeTab, onTabSelect }) {
  const { user } = useAuth();

  const getButtonClass = (tabName) => {
    return `w-full text-left flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-colors ${
      activeTab === tabName
        ? 'bg-rose-100 text-rose-600'
        : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
    }`;
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow-lg border border-gray-200">
      <div className="text-center mb-4 pb-4 border-b">
        <h2 className="font-bold text-lg text-gray-800">
          Hola, {user?.fullName || user?.username}
        </h2>
        <p className="text-sm text-gray-500">{user?.email}</p>
      </div>
      <nav className="space-y-2">
        <button
          onClick={() => onTabSelect('perfil')}
          className={getButtonClass('perfil')}
        >
          <FaUser />
          Mi Perfil
        </button>
        <button
          onClick={() => onTabSelect('pedidos')}
          className={getButtonClass('pedidos')}
        >
          <FaBox />
          Mis Pedidos
        </button>
      </nav>
    </div>
  );
}