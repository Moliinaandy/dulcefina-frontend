// src/pages/client/Profile.jsx
import React, { useState } from 'react';
import Header from '../../components/public/Header';
import Footer from '../../components/public/Footer';
import ProfileSidebar from '../../components/client/ProfileSidebar';
import ProfileDetails from '../../components/client/ProfileDetails';
import ProfileOrders from '../../components/client/ProfileOrders';
import { useAuth } from '../../hooks/useAuth';

const Profile = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('perfil'); 

  if (!user) return <div>Cargando...</div>;

  const renderContent = () => {
    switch (activeTab) {
      case 'perfil':
        return <ProfileDetails />;
      case 'pedidos':
        return <ProfileOrders />;
      default:
        return <ProfileDetails />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 text-gray-700">
      <Header />
      <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">
          Mi Cuenta
        </h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Columna 1: Barra Lateral de Navegación */}
          <div className="lg:col-span-1">
            <ProfileSidebar 
              activeTab={activeTab} 
              onTabSelect={setActiveTab} 
            />
          </div>
          
          {/* Columna 2: Contenido Principal */}
          <div className="lg:col-span-3">
            {/* El contenido cambia según el 'activeTab' */}
            {renderContent()} 
          </div>

        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Profile;