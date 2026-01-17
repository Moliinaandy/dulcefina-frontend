import React, { useState } from "react";
import {
  PaymentElement,
  useStripe,
  useElements
} from "@stripe/react-stripe-js";
import toast from 'react-hot-toast';

export default function StripePaymentForm({ onPaymentSuccess }) {
  const stripe = useStripe();
  const elements = useElements();

  const [message, setMessage] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!stripe || !elements) {
      return;
    }

    setIsLoading(true);

    const { error, paymentIntent } = await stripe.confirmPayment({
      elements,
      confirmParams: {

        return_url: `${window.location.origin}/checkout`,
      },

      redirect: "if_required",
    });

    if (error) {
      if (error.type === "card_error" || error.type === "validation_error") {
        setMessage(error.message);
        toast.error(error.message);
      } else {
        setMessage("Ocurrió un error inesperado.");
        toast.error("Error al procesar el pago.");
      }
    } else if (paymentIntent && paymentIntent.status === "succeeded") {
      // Pago Exitoso: Llamamos a la función del padre para crear el pedido en el backend.
      onPaymentSuccess(paymentIntent);
    } else {
      setMessage("El estado del pago no es definitivo.");
    }

    setIsLoading(false);
  };

  return (
    <form id="payment-form" onSubmit={handleSubmit} className="mt-4">
      {/* Componente oficial de Stripe que renderiza el input de tarjeta seguro */}
      <PaymentElement id="payment-element" options={{ layout: "tabs" }} />
      
      {/* Mensaje de error visual dentro del form */}
      {message && (
        <div id="payment-message" className="text-red-500 text-sm mt-3 text-center bg-red-50 p-2 rounded border border-red-200">
          {message}
        </div>
      )}

      <button
        disabled={isLoading || !stripe || !elements}
        id="submit"
        className="w-full bg-rose-500 hover:bg-rose-600 text-white font-bold py-3 px-4 rounded mt-6 disabled:opacity-50 transition-colors flex justify-center items-center"
      >
        {isLoading ? (
           <>
             <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent mr-2"></div>
             Procesando...
           </>
        ) : (
          "Pagar ahora"
        )}
      </button>
    </form>
  );
}