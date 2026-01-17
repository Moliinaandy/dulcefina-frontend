// src/pages/client/Checkout.jsx

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { useCart } from '../../context/CartContext';
import { orderService } from '../../services/orderService';
import { paymentService } from '../../services/paymentService'; 
import Header from '../../components/public/Header';
import Footer from '../../components/public/Footer';
import toast from 'react-hot-toast';

import { loadStripe } from '@stripe/stripe-js';
import { Elements } from '@stripe/react-stripe-js';
import StripePaymentForm from '../../components/client/StripePaymentForm'; 


const stripePromise = loadStripe("pk_test_51SWRsjPeQzgOio1nQOL28ZuXLQ77AINk7LlYrp6AOtYCNEBAMMINGSumrT1cdnCRPJnPm7araVHnBVvwQ79U2k9f00tLgUhch4"); 

export default function Checkout() {
    const navigate = useNavigate();
    const { user } = useAuth();
    const { cart, fetchCart } = useCart();

    const totalAmount = cart?.items ? cart.items.reduce((sum, item) => sum + item.subtotal, 0) : 0;
    
    const [customerName, setCustomerName] = useState(user?.fullName || '');
    const [shippingAddress, setShippingAddress] = useState('');
    const [customerPhone, setCustomerPhone] = useState('');
    const [paymentMethod, setPaymentMethod] = useState('YAPE');
    
    const [clientSecret, setClientSecret] = useState("");
    const [loading, setLoading] = useState(false);


    useEffect(() => {
        if (paymentMethod === 'TARJETA' && totalAmount > 0) {
            setClientSecret("");
            
            paymentService.createPaymentIntent(totalAmount)
                .then(res => {
                    setClientSecret(res.data.clientSecret);
                })
                .catch(err => {
                    console.error("Error initializing Stripe:", err);
                    toast.error("Error connecting to payment gateway.");
                });
        }
    }, [paymentMethod, totalAmount]);


    // --- FUNCION PARA CREAR PEDIDO EN BD---
    const handleCreateOrder = async (paymentData = null) => {
        if (!user) {
            toast.error('Please log in to complete purchase.');
            return;
        }

        const checkoutRequest = {
            customerName,
            shippingAddress,
            customerPhone,
            paymentMethod,

            paymentStatus: paymentData ? 'PAGADO' : 'PENDIENTE',

        };

        setLoading(true);

        try {
            const response = await orderService.createOrder(user.userId, checkoutRequest);
            const newOrder = response.data;
            
            await fetchCart(); 
            
            toast.success(`Order #${newOrder.orderId} placed successfully!`);
            navigate(`/pedido-confirmado/${newOrder.orderId}`);

        } catch (err) {
            console.error("Error creating order:", err);
            toast.error(err.response?.data || "Error processing order.");
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (paymentMethod === 'TARJETA') return; 
        
        await handleCreateOrder(null);
    };

    const onStripeSuccess = (paymentInfo) => {
        console.log("Stripe payment successful:", paymentInfo);
        handleCreateOrder(paymentInfo);
    };

    const appearance = {
        theme: 'stripe',
        variables: {
            colorPrimary: '#f43f5e', 
        },
    };
    const options = {
        clientSecret,
        appearance,
    };

    return (
        <div className="min-h-screen flex flex-col bg-gray-50 text-gray-700">
            <Header />
            <main className="flex-grow container mx-auto px-4 py-12">
                <h1 className="text-3xl font-bold text-center mb-8">Finalizar Compra</h1>
                
                <div className="max-w-3xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
                    
                    {/* Shipping Form */}
                    <div className="space-y-4 bg-white p-6 rounded-lg shadow h-fit">
                        <h2 className="text-xl font-semibold mb-4">Datos de Envío</h2>
                        
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Nombre Completo</label>
                            <input type="text" value={customerName} onChange={(e) => setCustomerName(e.target.value)} className="mt-1 block w-full px-3 py-2 border rounded-md shadow-sm" required />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Dirección</label>
                            <input type="text" value={shippingAddress} onChange={(e) => setShippingAddress(e.target.value)} placeholder="Ej: Av. Siempre Viva 123" className="mt-1 block w-full px-3 py-2 border rounded-md shadow-sm" required />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Teléfono</label>
                            <input type="tel" value={customerPhone} onChange={(e) => setCustomerPhone(e.target.value)} className="mt-1 block w-full px-3 py-2 border rounded-md shadow-sm" required />
                        </div>

                        {/* Payment Method Selection */}
                        <h2 className="text-xl font-semibold pt-4 mb-4">Método de Pago</h2>
                        <select
                            value={paymentMethod}
                            onChange={(e) => setPaymentMethod(e.target.value)}
                            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm mb-4 focus:ring-rose-500 focus:border-rose-500"
                        >
                            <option value="YAPE">Yape/Plin (Contra entrega)</option>
                            <option value="EFECTIVO">Efectivo (Contra entrega)</option>
                            <option value="TARJETA">Tarjeta de Crédito/Débito</option>
                        </select>
                        
                        {/* --- CONDITIONAL RENDERING --- */}
                        {paymentMethod === 'TARJETA' ? (
                            <div className="mt-2">
                                <p className="text-sm text-gray-500 mb-2 italic">
                                    Pago seguro con Stripe. Total: S/ {totalAmount.toFixed(2)}
                                </p>
                                {/* Render Stripe Form only when clientSecret is available */}
                                {clientSecret ? (
                                    <Elements options={options} stripe={stripePromise}>
                                        <StripePaymentForm onPaymentSuccess={onStripeSuccess} />
                                    </Elements>
                                ) : (
                                    <div className="text-center py-4 text-gray-500">
                                        <div className="animate-spin rounded-full h-6 w-6 border-t-2 border-rose-500 mx-auto mb-2"></div>
                                        Cargando pasarela...
                                    </div>
                                )}
                            </div>
                        ) : (
                            // Regular Button for Cash/Yape
                            <button 
                                onClick={handleSubmit}
                                disabled={loading}
                                className="w-full bg-rose-500 hover:bg-rose-600 text-white font-bold py-3 px-4 rounded mt-6 disabled:opacity-50 transition-colors shadow-md"
                            >
                                {loading ? 'Procesando...' : 'Realizar Pedido'}
                            </button>
                        )}
                    </div>

                    {/* Order Summary (Unchanged) */}
                    <div className="bg-white p-6 rounded-lg shadow h-fit">
                         <h2 className="text-xl font-semibold mb-4">Resumen de tu Pedido</h2>
                         {cart && cart.items.map(item => (
                            <div key={item.cartItemId} className="flex justify-between items-center text-sm py-2 border-b">
                                <span>{item.product.name} x {item.quantity}</span>
                                <span className="font-medium">S/ {item.subtotal.toFixed(2)}</span>
                            </div>
                        ))}
                        <div className="flex justify-between items-center text-xl font-bold mt-4 pt-2 border-t border-gray-200">
                            <span>Total</span>
                            <span className="text-rose-500">S/ {totalAmount.toFixed(2)}</span>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}