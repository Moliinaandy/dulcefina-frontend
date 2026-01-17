import React from "react";

const Footer = () => {
  return (
    <footer className="bg-pink-100 text-stone-500 mt-10">
      <div className="container mx-auto py-10 px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-lg font-semibold mb-4">DULCEFINA</h3>
          <p>
            Somos una pastelería que combina arte y sabor para tus momentos más
            especiales. Descubre nuestras tortas, postres y experiencias únicas.
          </p>
        </div>
        <div>
          <h3 className="text-lg font-semibold mb-4">Enlaces</h3>
          <ul className="space-y-2">
            <li><a href="/tienda" className="hover:text-rose-300">Tienda</a></li>
            <li><a href="/workshop" className="hover:text-rose-300">Workshop</a></li>
            <li><a href="/contact" className="hover:text-rose-300">Contáctanos</a></li>
          </ul>
        </div>
        <div>
          <h3 className="text-lg font-semibold mb-4">Contáctanos</h3>
          <p>Teléfono: (01) 421-4047</p>
          <p>Celular: 966 295 915</p>
          <p>Email: info@dulcefina.com.pe</p>
        </div>
      </div>
      <div className="bg-pink-200 text-center py-3">
        © 2025 Dulcefina - Todos los derechos reservados
      </div>
    </footer>
  );
};

export default Footer;
