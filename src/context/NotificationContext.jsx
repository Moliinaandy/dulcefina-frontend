import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useAuth } from './AuthContext';
import { notificationService } from '../services/notificationService';

const NotificationContext = createContext();

export const useNotification = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotification must be used within a NotificationProvider');
  }
  return context;
};

export const NotificationProvider = ({ children }) => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const { isAdmin } = useAuth();


  const fetchNotifications = useCallback(async () => {
    if (!isAdmin) {
      setNotifications([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    try {
      const res = await notificationService.getNotifications();
      setNotifications(res.data || []);
    } catch (err) {
      console.error("Error cargando notificaciones de admin:", err);
      setNotifications([]);
    } finally {
      setLoading(false);
    }
  }, [isAdmin]);

  useEffect(() => {
    fetchNotifications();
  }, [fetchNotifications]);

  const markAllAsRead = async () => {
    if (notifications.length === 0) return;

    const notificationIds = notifications.map(n => n.id);

    setNotifications([]);

    try {
      await notificationService.markAsRead(notificationIds);
    } catch (err) {
      console.error("Error al marcar notificaciones como leídas:", err);
      fetchNotifications();
    }
  };

  const value = {
    notifications, 
    totalCount: notifications.length, 
    loading,
    markAllAsRead,
    refreshNotifications: fetchNotifications
  };

  return <NotificationContext.Provider value={value}>{children}</NotificationContext.Provider>;
};