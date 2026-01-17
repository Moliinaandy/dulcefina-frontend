import React from 'react';
import { Link } from 'react-router-dom';
import Header from '../../components/public/Header';
import Footer from '../../components/public/Footer';
import ProductCard from '../../components/public/ProductCard';
import { useFavorite } from '../../context/FavoriteContext';
import { FaHeartBroken } from 'react-icons/fa';
import toast from 'react-hot-toast'; 

export default function FavoritesPage() {
    const { favoriteProducts, loading, error, removeFavorite } = useFavorite();

    const handleRemove = async (productId) => {
        try {
            await removeFavorite(productId);
        } catch (err) {
            console.error("Error al quitar favorito desde página:", err);
            toast.error("Error al quitar de favoritos. Inténtalo de nuevo.");
        }
    };

    const renderContent = () => {
        if (loading) {
            return (
                <div className="flex items-center justify-center py-24">
                    <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-rose-400"></div>
                </div>
            );
        }
        if (error) {
            return <div className="text-center text-red-500 py-6">{error}</div>;
        }
        if (favoriteProducts.length === 0) {
            return (
                <div className="text-center text-gray-500 py-16">
                    <FaHeartBroken className="text-4xl text-gray-400 mx-auto mb-4" />
                    <p className="text-xl mb-6">Aún no tienes productos favoritos guardados.</p>
                    <Link
                        to="/tienda"
                        className="inline-block px-8 py-3 bg-rose-500 text-white font-semibold rounded-lg shadow hover:bg-rose-600 transition-colors"
                    >
                        Explorar Tienda
                    </Link>
                </div>
            );
        }

        return (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {favoriteProducts.map(product => (
                    <div key={product.productId} className="relative group">
                        <ProductCard product={product} />
                        <button
                            onClick={() => handleRemove(product.productId)}
                            className="absolute top-3 right-3 p-2 bg-white/80 rounded-full text-red-500 hover:bg-red-100 hover:text-red-700 opacity-0 group-hover:opacity-100 transition-all duration-300 shadow"
                            title="Quitar de Favoritos"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>
                ))}
            </div>
        );
    };

    return (
        <div className="min-h-screen flex flex-col bg-gray-50 text-gray-700">
            <Header />
            <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <h1 className="text-3xl font-bold text-center text-gray-800 mb-10">
                    Mis Productos Favoritos
                </h1>
                {renderContent()}
            </main>
            <Footer />
        </div>
    );
}