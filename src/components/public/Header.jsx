// src/components/public/Header.jsx

import React, { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaPhoneAlt, FaEnvelope, FaUser, FaHeart, FaShoppingCart, FaSignOutAlt, FaBell } from "react-icons/fa";
import { FaWhatsapp, FaInstagram, FaFacebookF, FaYoutube } from "react-icons/fa";
import { useAuth } from "../../context/AuthContext";
import { useCart } from "../../context/CartContext";
import { useFavorite } from "../../context/FavoriteContext";
import { useNotification } from "../../context/NotificationContext";
import NotificationDropdown from "../admin/NotificationDropdown";

const useOnClickOutside = (ref, handler) => {
  useEffect(() => {
    const listener = (event) => {
      if (!ref.current || ref.current.contains(event.target)) {
        return;
      }
      handler(event);
    };
    document.addEventListener("mousedown", listener);
    document.addEventListener("touchstart", listener);
    return () => {
      document.removeEventListener("mousedown", listener);
      document.removeEventListener("touchstart", listener);
    };
  }, [ref, handler]);
};


const Header = () => {
  const { isAuthenticated, isAdmin, isClient, user, logout } = useAuth();
  const { cartCount } = useCart(); 
  const { favoriteCount } = useFavorite();
  const { totalCount } = useNotification();
  const navigate = useNavigate();

  const [showNotifications, setShowNotifications] = useState(false);
  const notificationRef = useRef(); 
  useOnClickOutside(notificationRef, () => setShowNotifications(false));

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="w-full shadow-md">
      {/* Barra superior */}
      <div className="bg-rose-200 text-sm text-stone-500 py-2 px-6 flex justify-between items-center">
        <div className="flex gap-6 items-center">
          <span className="flex items-center gap-1">
            <FaPhoneAlt /> (01) 421-4047
          </span>
          <span className="flex items-center gap-1">
            <FaWhatsapp className="text-green-500" /> 966 295 915
          </span>
          <span className="flex items-center gap-1">
            <FaEnvelope /> info@dulcefina.com.pe
          </span>
        </div>
        <div className="flex items-center gap-4">
          {isAuthenticated ? (
            <>
              <span>Hola, {user?.fullName || user?.username}</span>
              <button onClick={handleLogout} className="hover:text-white cursor-pointer flex items-center gap-1">
                <FaSignOutAlt /> Cerrar sesión
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="hover:text-white cursor-pointer">Inicia sesión</Link>
              <Link to="/register" className="hover:text-white cursor-pointer">Registrarse</Link>
            </>
          )}
        </div>
      </div>

      {/* Franja rosa con logo y redes */}
      <div className="bg-rose-100 py-6 px-8 flex justify-between items-center">
        {/* Redes sociales */}
        <div className="flex gap-4 text-stone-500 text-lg">
          <a href="#" className="hover:text-white"><FaInstagram /></a>
          <a href="#" className="hover:text-white"><FaFacebookF /></a>
          <a href="#" className="hover:text-white"><FaYoutube /></a>
        </div>

        {/* Logo / Marca */}
        <div className="text-2xl md:text-3xl font-bold tracking-widest text-stone-500">
          DULCEFINA
        </div>

        {/* Íconos carrito y favoritos */}
        <div className="flex items-center gap-6 text-stone-500">
          {isClient && (
            <>
              <Link to="/profile">
                <FaUser className="text-xl hover:text-white cursor-pointer" />
              </Link>
              <Link to="/favorites" className="flex items-center gap-1" title="Mis Favoritos">
                <FaHeart className="text-xl hover:text-red-600 cursor-pointer transition-colors" />
                {favoriteCount > 0 && (
                  <span className="text-xs bg-red-500 text-white rounded-full px-1.5 py-0.5 leading-none"> 
                    {favoriteCount}
                  </span>
                )}
              </Link>
              <Link to="/cart" className="flex items-center gap-2">
                <FaShoppingCart className="text-xl hover:text-white cursor-pointer" />
                <span>({cartCount} items)</span>
              </Link>
            </>
          )}
          {isAdmin && (
            <div ref={notificationRef} className="relative">
              <button 
                onClick={() => setShowNotifications(prev => !prev)}
                className="relative" 
                title="Notificaciones"
              >
                <FaBell className="text-xl hover:text-rose-500 cursor-pointer transition-colors" />
                {totalCount > 0 && (
                  <span className="absolute -top-2 -right-2 w-4 h-4 text-xs bg-red-500 text-white rounded-full flex items-center justify-center leading-none">
                    {totalCount > 9 ? '9+' : totalCount}
                  </span>
                )}
              </button>
              {showNotifications && (
                <NotificationDropdown onClose={() => setShowNotifications(false)} />
              )}
            </div>
          )}
        </div>
      </div>

      {/* Menú de navegación */}
      <nav className="bg-white shadow-sm">
        <ul className="flex justify-center gap-8 py-4 text-stone-500 font-medium uppercase tracking-wide text-sm">
          <li><Link to="/" className="hover:text-rose-200">Home</Link></li>
          <li><Link to="/nosotros" className="hover:text-rose-200">Nosotros</Link></li>
          <li><Link to="/tienda" className="hover:text-rose-200">Tienda</Link></li>
          <li><Link to="/novias" className="hover:text-rose-200">Novias</Link></li>
          <li><Link to="/factory" className="hover:text-rose-200">Dulcefina Factory</Link></li>
          <li><Link to="/workshop" className="hover:text-rose-200">Workshop</Link></li>
          <li><Link to="/blog" className="hover:text-rose-200">Blog</Link></li>
          <li><Link to="/contacto" className="hover:text-rose-200">Contáctanos</Link></li>
          {isAdmin && <li><Link to="/admin" className="hover:text-rose-200">Dashboard</Link></li>}
        </ul>
      </nav>
    </header>
  );
};

export default Header;