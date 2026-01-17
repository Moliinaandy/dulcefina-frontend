import api from './api';

export const stripeService = {

    createCheckoutSession: (sessionRequest) => {
        return api.post('/stripe/create-checkout-session', sessionRequest);
    },

    confirmSession: (confirmRequest) => {
        return api.post('/stripe/confirm-session', confirmRequest);
    }
};