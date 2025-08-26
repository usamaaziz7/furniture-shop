const Stripe = require('stripe');
require('dotenv').config();

const stripe = new Stripe(
  process.env.STRIPE_SECRET_KEY || "sk_test_51RusKARovugUPWMrmQmRFbydsJiYxt9Fkr9LsOFRe9ePIaA8bWxRsB4yaEOrOXLm7XiYtCcYvYuW4DoMtIv2hlqZ00MQMDI2ek"
);

// Create PaymentIntent (for card payment form method)
exports.createPaymentIntent = async (req, res) => {
  try {
    const { amount } = req.body; // amount in cents
    if (!amount) {
      return res.status(400).json({ error: 'Amount is required' });
    }

    const paymentIntent = await stripe.paymentIntents.create({
      amount,
      currency: 'usd',
      automatic_payment_methods: { enabled: true },
    });

    res.send({
      clientSecret: paymentIntent.client_secret,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Create Checkout Session (for Stripe-hosted checkout page)
exports.createCheckoutSession = async (req, res) => {
  try {
    const { cartItems } = req.body;

    if (!cartItems || cartItems.length === 0) {
      return res.status(400).json({ error: 'Cart items are required' });
    }

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      mode: 'payment',
      line_items: cartItems.map(item => ({
        price_data: {
          currency: 'usd',
          product_data: {
            name: item.name,
          },
          unit_amount: Math.round(item.price * 100), // cents
        },
        quantity: item.quantity,
      })),
      success_url: "http://localhost:3000/thank-you?session_id={CHECKOUT_SESSION_ID}",
      cancel_url: 'http://localhost:3000/payment-cancel',
    });

    res.json({ url: session.url });
  } catch (error) {
    console.error('Stripe error:', error);
    res.status(500).json({ error: error.message });
  }
};

