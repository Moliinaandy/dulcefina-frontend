import React, { useEffect, useState, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Header from '../../components/public/Header';
import Footer from '../../components/public/Footer';
import ProductCard from '../../components/public/ProductCard';
import { productService } from '../../services/productService';

export default function Shop() {
  // --- Estados Principales ---
  const [products, setProducts] = useState([]); 
  const [filteredProducts, setFilteredProducts] = useState([]); 
  const [categories, setCategories] = useState([]); 
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // --- Estados para Filtros ---
  const [maxPrice, setMaxPrice] = useState(500); 
  const [currentPrice, setCurrentPrice] = useState(500); 
  const [selectedCategories, setSelectedCategories] = useState([]); 

  const [sortOrder, setSortOrder] = useState('default');
  
  const navigate = useNavigate();

  // --- Carga inicial de productos y categorías ---
  useEffect(() => {
    let mounted = true;
    setLoading(true);
    
    productService.listAll()
      .then(res => {
        if (!mounted) return;
        const data = res.data || [];
        setProducts(data);

        const categoryMap = new Map();
        const categoryCounts = new Map();
        let overallMaxPrice = 0;

        data.forEach(prod => {
          if (prod.category) {
            const catId = prod.category.categoryId;
            if (!categoryMap.has(catId)) {
              categoryMap.set(catId, prod.category);
            }
            categoryCounts.set(catId, (categoryCounts.get(catId) || 0) + 1);
          }
          
          if (prod.priceBase > overallMaxPrice) {
            overallMaxPrice = prod.priceBase;
          }
        });

        const uniqueCategories = Array.from(categoryMap.values()).map(cat => ({
          ...cat,
          count: categoryCounts.get(cat.categoryId) || 0
        }));
        
        const roundedMaxPrice = Math.ceil(overallMaxPrice > 0 ? overallMaxPrice : 500);
        setCategories(uniqueCategories);
        setMaxPrice(roundedMaxPrice);
        setCurrentPrice(roundedMaxPrice);
      })
      .catch(err => {
        console.error('Error cargando productos', err);
        setError('No se pudieron cargar los productos. Intenta más tarde.');
      })
      .finally(() => { 
          if (mounted) {
              setLoading(false); 
          }
      });

    return () => { mounted = false; };
  }, []);

  // --- Lógica de Filtrado ---
  const applyFiltersAndSort = useCallback((allProducts, priceLimit, categoryIds, currentSortOrder) => {
        console.log("Applying filters and sort:", { priceLimit, categoryIds, currentSortOrder }); 
        let tempProducts = [...allProducts];

        // --- Filtering ---
        // Filter by Price
        tempProducts = tempProducts.filter(p => p.priceBase <= priceLimit);
        // Filter by Category
        if (categoryIds.length > 0) {
            tempProducts = tempProducts.filter(p =>
                p.category && categoryIds.includes(p.category.categoryId)
            );
        }

        // --- Sorting ---
        switch (currentSortOrder) {
            case 'price-asc':
                tempProducts.sort((a, b) => a.priceBase - b.priceBase);
                break;
            case 'price-desc':
                tempProducts.sort((a, b) => b.priceBase - a.priceBase);
                break;
            case 'latest':
                tempProducts.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
                break;
            case 'default':
            default:
                break;
        }
        
        console.log("Filtered & Sorted results:", tempProducts.length); 
        setFilteredProducts(tempProducts);

    }, []);

  useEffect(() => {
    if (!loading && products.length > 0) {
        applyFiltersAndSort(products, currentPrice, selectedCategories, sortOrder);
    }
  }, [products, currentPrice, selectedCategories, sortOrder, loading, applyFiltersAndSort]);


  // --- Manejadores de Interacción ---
  const handlePriceChange = (e) => {
    setCurrentPrice(Number(e.target.value));
  };

  const handleCategoryToggle = (categoryId) => {
    setSelectedCategories(prev => {
        const isSelected = prev.includes(categoryId);
        if (isSelected) {
            return prev.filter(id => id !== categoryId);
        } else {
            return [...prev, categoryId];
        }
    });
  };
  
  const resetCategories = () => {
    setSelectedCategories([]);
  };

  const handleSortChange = (e) => {
        setSortOrder(e.target.value);
    };

  // --- Renderizado ---
  return (
    <div className="min-h-screen flex flex-col bg-white text-gray-700">
      <Header />

      <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        <div className="text-center mb-10">
          <h1 className="text-4xl font-light text-gray-800 mb-2">Tienda</h1>
          <p className="text-sm text-gray-500">
            <Link to="/" className="hover:text-rose-500 transition-colors">INICIO</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-700 font-medium">TIENDA</span>
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-10">

          {/* --- BARRA LATERAL --- */}
          <aside className="w-full lg:w-1/4">

            <div className="mb-8">
              <button
                onClick={() => navigate('/personalizar')}
                className="w-full px-6 py-3 bg-rose-100 hover:bg-rose-200 text-rose-700 font-semibold rounded-lg shadow-sm transition duration-200 text-center"
              >
                Personaliza tu pastel
              </button>
            </div>
            
            {/* Filtro Precio */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4 pb-2 border-b">
                Filtrar por precio
              </h3>
              <div className="px-1">
                <input 
                  type="range" 
                  min="0" 
                  max={maxPrice}
                  value={currentPrice}
                  onChange={handlePriceChange} 
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:bg-rose-500 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4" 
                />
                <div className="flex justify-between text-sm text-gray-600 mt-2">
                  <span>Precio: S/ 0 — S/ {currentPrice}</span>
                </div>
              </div>
            </div>

            {/* Filtro Categorías */}
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-4 pb-2 border-b">
                Categorías del producto
              </h3>
              <ul className="space-y-3 text-sm text-gray-700">
                <li
                  onClick={resetCategories}
                  className={`cursor-pointer font-semibold ${
                    selectedCategories.length === 0 
                      ? 'text-rose-600' 
                      : 'text-gray-600 hover:text-rose-500'
                  } transition-colors`}
                >
                  Ver Todas
                </li>
                
                {categories.map(cat => (
                  <li 
                    key={cat.categoryId}
                    onClick={() => handleCategoryToggle(cat.categoryId)}
                    className={`flex justify-between items-center cursor-pointer group transition-colors ${
                      selectedCategories.includes(cat.categoryId) ? 'font-bold text-rose-600' : 'text-gray-700'
                    }`}
                  >
                    <span className="group-hover:text-rose-500">{cat.name}</span>
                    <span 
                      className={`text-xs px-2 py-0.5 rounded-full ${
                        selectedCategories.includes(cat.categoryId) 
                          ? 'bg-rose-100 text-rose-700' 
                          : 'bg-gray-100 text-gray-600'
                      }`}
                    >
                      {cat.count}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          {/* --- SECCIÓN DE PRODUCTOS --- */}
          <section className="w-full lg:w-3/4">
            
            <div className="flex flex-col sm:flex-row justify-between items-center mb-6 pb-4 border-b">
              <span className="text-sm text-gray-600 mb-3 sm:mb-0">
                Mostrando {filteredProducts.length} resultados 
              </span>
              
              <select 
                  value={sortOrder}
                  onChange={handleSortChange}
                  className="border border-gray-300 rounded-md py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-rose-300 transition-shadow"
              >
                  <option value="default">Orden predeterminado</option>
                  <option value="price-asc">Ordenar por precio: bajo a alto</option>
                  <option value="price-desc">Ordenar por precio: alto a bajo</option>
                  <option value="latest">Ordenar por más recientes</option>
              </select>
            </div>
            {loading && (
              <div className="flex items-center justify-center py-24">
                <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-rose-500"></div>
              </div>
            )}

            {error && (
              <div className="text-center text-red-500 py-6">{error}</div>
            )}

            {!loading && !error && filteredProducts.length === 0 && (
              <div className="text-center text-gray-500 py-6">
                No hay productos que coincidan con tu búsqueda.
              </div>
            )}

            {!loading && !error && filteredProducts.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {filteredProducts.map(prod => (
                  <ProductCard key={prod.productId || prod.id || prod.slug} product={prod} />
                ))}
              </div>
            )}
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}