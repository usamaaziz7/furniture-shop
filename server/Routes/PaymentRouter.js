const express = require('express');
const router = express.Router();
const { createPaymentIntent, createCheckoutSession } = require('../Controllers/PaymentController');

// Create Payment Intent (for custom payment forms)
router.post('/create-payment-intent', createPaymentIntent);

// Create Checkout Session (for Stripe-hosted payment page)
router.post('/create-checkout-session', createCheckoutSession);

module.exports = router;


