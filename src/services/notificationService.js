import api from './api';

const BASE_URL = '/notifications'; 

export const notificationService = {

  getNotifications: () => {
    return api.get(BASE_URL);
  },

  markAsRead: (notificationIds) => {
    return api.post(`${BASE_URL}/mark-as-read`, { ids: notificationIds });
  }
};