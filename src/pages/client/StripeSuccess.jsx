import React, { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { stripeService } from '../../services/stripeService';
import { useAuth } from '../../hooks/useAuth';
import { useCart } from '../../context/CartContext'; 
import Header from '../../components/public/Header';
import Footer from '../../components/public/Footer';
import toast from 'react-hot-toast';

export default function StripeSuccess() {
    const [searchParams] = useSearchParams();
    const sessionId = searchParams.get('session_id'); 
    const navigate = useNavigate();
    const { user } = useAuth();
    const { fetchCart } = useCart();
    
    const [status, setStatus] = useState('loading'); 

    useEffect(() => {
        if (!sessionId || !user) {
            setStatus('error');
            return;
        }

        const confirmOrder = async () => {
            try {
                const response = await stripeService.confirmSession({
                    sessionId: sessionId,
                    userId: user.userId
                });
                
                const newOrder = response.data;
                await fetchCart();

                setStatus('success');
                toast.success(`¡Pedido #${newOrder.orderId} confirmado!`);
                
                setTimeout(() => {
                    navigate(`/pedido-confirmado/${newOrder.orderId}`);
                }, 2000);

            } catch (err) {
                console.error("Error confirmando pago:", err);
                setStatus('error');
                toast.error("Hubo un problema registrando tu pedido. Contáctanos.");
            }
        };

        confirmOrder();
        
    }, [sessionId, user, navigate, fetchCart]);

    return (
        <div className="min-h-screen flex flex-col bg-gray-50 text-gray-700">
            <Header />
            <main className="flex-grow flex flex-col items-center justify-center py-20 text-center px-4">
                {status === 'loading' && (
                    <>
                        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-rose-500 mb-6"></div>
                        <h2 className="text-2xl font-bold text-gray-800">Procesando tu pago...</h2>
                        <p className="text-gray-500 mt-2">Por favor no cierres esta ventana.</p>
                    </>
                )}

                {status === 'success' && (
                    <>
                        <div className="text-green-500 text-6xl mb-4">✓</div>
                        <h2 className="text-3xl font-bold text-gray-800">¡Pago Exitoso!</h2>
                        <p className="text-gray-600 mt-2">Estamos redirigiéndote a tu pedido...</p>
                    </>
                )}

                {status === 'error' && (
                    <>
                        <div className="text-red-500 text-6xl mb-4">✕</div>
                        <h2 className="text-2xl font-bold text-gray-800">Algo salió mal</h2>
                        <p className="text-gray-600 mt-2">No pudimos confirmar tu pedido automáticamente.</p>
                        <p className="text-gray-500 text-sm mt-4">Si se te cobró, por favor contáctanos con tu ID de sesión: {sessionId}</p>
                        <button 
                            onClick={() => navigate('/tienda')}
                            className="mt-6 px-6 py-2 bg-rose-500 text-white rounded-lg hover:bg-rose-600"
                        >
                            Volver a la Tienda
                        </button>
                    </>
                )}
            </main>
            <Footer />
        </div>
    );
}