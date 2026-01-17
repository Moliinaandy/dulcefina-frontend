import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

const ProtectedRoute = ({ children, requireAuth = true, requireRole = null }) => {
  const { isAuthenticated, isAdmin, isClient } = useAuth();
  const location = useLocation();

  if (requireAuth && !isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (requireRole === 'admin' && !isAdmin) {
    return <Navigate to="/" replace />;
  }

  if (requireRole === 'client' && !isClient) {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default ProtectedRoute;
