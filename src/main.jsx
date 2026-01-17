// src/main.jsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { CustomizationProvider } from './context/CustomizationContext';
import { FavoriteProvider } from './context/FavoriteContext';
import { NotificationProvider } from './context/NotificationContext';
import { BrowserRouter } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <CustomizationProvider>
            <FavoriteProvider>
              <NotificationProvider> 
                <App />
                <Toaster 
                position="top-center"
                reverseOrder={false}
                toastOptions={{

                  style: {
                    border: '1px solid #fda4af',
                    padding: '16px',
                    color: '#4b5563', 
                  },
                  success: {
                    iconTheme: {
                      primary: '#f43f5e', 
                      secondary: '#fff',
                    },
                  },
                  error: {
                    iconTheme: {
                      primary: '#ef4444',
                      secondary: '#fff',
                    },
                  },
                }}
              />
              </NotificationProvider>
            </FavoriteProvider>
          </CustomizationProvider>
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);