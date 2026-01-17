import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Home from '../pages/public/Home';
import Shop from '../pages/client/Shop';
import ProductosPanel from '../pages/admin/ProductosPanel';
import CustomizeCake from '../pages/client/CustomizeCake';
import CustomizeStep1 from '../pages/client/CustomizeStep1';
import CustomizeStep2 from '../pages/client/CustomizeStep2';
import Login from '../pages/public/Login';
import Register from '../pages/public/Register';
import Profile from '../pages/client/Profile';
import Cart from '../pages/client/Cart';
import Checkout from '../pages/client/Checkout';
import Dashboard from '../pages/admin/Dashboard';
import ProtectedRoute from '../components/shared/ProtectedRoute';
import UsuariosPanel from '../pages/admin/UsuariosPanel';
import ProductDetail from '../pages/client/ProductDetail';
import PedidosPanel from '../pages/admin/PedidosPanel';
import FavoritesPage from '../pages/client/FavoritesPage';
import ProveedoresPanel from '../pages/admin/ProveedoresPanel';
import StripeSuccess from '../pages/client/StripeSuccess';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/tienda" element={<Shop />} />
      <Route path="/product/:identifier" element={<ProductDetail />} />
      <Route path="/personalizar" element={<CustomizeCake />} />
      <Route path="/personalizar/paso2" element={<CustomizeStep2 />} />
      <Route path="/profile" element={<ProtectedRoute requireRole="cliente"><Profile /></ProtectedRoute>} />
      <Route path="/cart" element={<ProtectedRoute requireRole="cliente"><Cart /></ProtectedRoute>} />
      <Route path="/checkout" element={<ProtectedRoute requireRole="cliente"><Checkout /></ProtectedRoute>} />
      {/* <Route path="/pedido-confirmado/:orderId" element={<ProtectedRoute requireRole="cliente"><OrderSuccess /></ProtectedRoute>} /> */}
      <Route path="/stripe/success" element={<ProtectedRoute requireRole="cliente"><StripeSuccess /></ProtectedRoute>} />
      <Route path="/favorites" element={<ProtectedRoute requireRole="cliente"><FavoritesPage /></ProtectedRoute>} />
      <Route path="/admin" element={<ProtectedRoute requireRole="admin"><Dashboard /></ProtectedRoute>} />
      <Route path="/admin/dashboard" element={<ProtectedRoute requireRole="admin"><Dashboard /></ProtectedRoute>} />
      <Route path="/admin/ProductosPanel" element={<ProtectedRoute requireRole="admin"><ProductosPanel /></ProtectedRoute>} />
      <Route path="/admin/UsuariosPanel" element={<ProtectedRoute requireRole="admin"><UsuariosPanel /></ProtectedRoute>} />
      <Route path="/admin/PedidosPanel" element={<ProtectedRoute requireRole="admin"><PedidosPanel /></ProtectedRoute>} />
      <Route path="/admin/ProveedoresPanel" element={<ProtectedRoute requireRole="admin"><ProveedoresPanel /></ProtectedRoute>} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
