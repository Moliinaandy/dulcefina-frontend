import React, { useState, useEffect } from "react";
import Header from "../../components/public/Header";
import Footer from "../../components/public/Footer";
import ProductCard from "../../components/public/ProductCard";
import { productService } from "../../services/productService";

const Home = () => {
  // Slider
  const slides = [
    {
      id: 1,
      image: "src/assets/banner1.jpg",
      title: "DULCEFINA SCHOOL",
      subtitle: "Aprende junto a Rosalyn en nuestros workshops únicos.",
      description: "Descubre técnicas, recetas y mucha creatividad en un ambiente inspirador.",
      button: "CONOCE MÁS",
    },
    {
      id: 2,
      image: "src/assets/banner2.jpg",
      title: "CELEBRA CON ESTILO",
      subtitle: "Diseños únicos para cada ocasión especial.",
      description: "Personaliza tu torta y sorprende a tus invitados.",
      button: "VER TIENDA",
    },
    {
      id: 3,
      image: "src/assets/banner3.jpg",
      title: "EXPERIENCIA DULCEFINA",
      subtitle: "Más que postres, momentos inolvidables.",
      description: "Vive el arte de la repostería en cada bocado.",
      button: "DESCUBRE MÁS",
    },
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [slides.length]);

  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [productError, setProductError] = useState(null);

  useEffect(() => {
    let mounted = true;
    setLoadingProducts(true);
    setProductError(null);

    productService.listAll()
      .then(res => {
        if (!mounted) return;
        const productsArray = Array.isArray(res.data) 
            ? res.data 
            : (res.data.content || []); 

        const productsToShow = productsArray.slice(0, 4); 
        setFeaturedProducts(productsToShow);
      })
      .catch(err => {
        if (!mounted) return;
        console.error("Error cargando productos destacados:", err);
        setProductError("No se pudieron cargar los productos destacados.");
      })
      .finally(() => {
        if (mounted) setLoadingProducts(false);
      });

    return () => { mounted = false; };
  }, []);

  return (
    <div className="bg-white text-gray-400 font-sans">
      {/* Header */}
      <Header />

      {/* Hero Slider */}
      <section className="relative w-full h-[500px] overflow-hidden">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              index === currentSlide ? "opacity-100" : "opacity-0"
            }`}
          >
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-[500px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent flex flex-col justify-center items-start px-10 md:px-20 text-white">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">{slide.title}</h2>
              <p className="text-lg md:text-xl mb-2">{slide.subtitle}</p>
              <p className="text-lg md:text-xl mb-6">{slide.description}</p>
              <button className="bg-emerald-200 hover:bg-rose-200 px-6 py-3 rounded-md text-white font-semibold">
                {slide.button}
              </button>
            </div>
          </div>
        ))}

        {/* Indicadores del slider */}
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex gap-3">
          {slides.map((_, idx) => (
            <button
              key={idx}
              className={`w-3 h-3 rounded-full ${
                idx === currentSlide ? "bg-rose-300" : "bg-rose-200"
              }`}
              onClick={() => setCurrentSlide(idx)}
            ></button>
          ))}
        </div>
      </section>

      {/* Sección de productos destacados */}
      <section className="py-16 px-6 md:px-20 bg-pink-50">
        <h2 className="text-center text-3xl font-bold text-stone-500 mb-2">¡Las más pedidas!</h2>
        <p className="text-center text-stone-500 mb-10">
          Las preferidas por nuestros <span className="font-semibold text-rose-300">#Dulcefinalovers</span>, 
          encuéntralas en sus diferentes tamaños y sabores.
        </p>

        {/* --- RENDER PRODUCTOS REALES --- */}
        {loadingProducts && (
          <div className="text-center py-8 text-gray-500">Cargando productos...</div>
        )}
        {productError && (
          <div className="text-center py-8 text-red-500">{productError}</div>
        )}
        {!loadingProducts && !productError && featuredProducts.length === 0 && (
           <div className="text-center py-8 text-gray-500">No hay productos destacados por ahora.</div>
        )}
        {!loadingProducts && !productError && featuredProducts.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.productId || product.id} product={product} /> 
            ))}
          </div>
        )}
        
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Home;
