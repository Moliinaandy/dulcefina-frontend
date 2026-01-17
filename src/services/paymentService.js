import api from './api';

export const paymentService = {

  createPaymentIntent: (amount) => {
    return api.post('/stripe/create-payment-intent', { amount });
  },

  confirmSession: (confirmRequest) => {
      return api.post('/stripe/confirm-session', confirmRequest);
  },

  processCheckoutWithPayment: (userId, checkoutData, paymentData) => {
      const payload = {
          checkoutData: checkoutData,
          paymentData: paymentData
      };
      return api.post(`/payments/${userId}/process-checkout`, payload);
  }
};