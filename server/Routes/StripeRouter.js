const express = require("express");
const router = express.Router();
const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY);
const Order = require("../Models/Order");
const { sendOrderConfirmation } = require("../utils/emailService");

router.post(
  "/webhook",
  express.raw({ type: "application/json" }), // only raw here
  async (req, res) => {
    const sig = req.headers["stripe-signature"];
    let event;

    try {
      event = stripe.webhooks.constructEvent(
        req.body,
        sig,
        process.env.STRIPE_WEBHOOK_SECRET
      );
    } catch (err) {
      console.error("❌ Webhook signature verification failed:", err.message);
      return res.status(400).send(`Webhook Error: ${err.message}`);
    }

    if (event.type === "checkout.session.completed") {
      const session = event.data.object;

      try {
        const orderId = session.metadata.orderId; // ✅ from metadata
        const order = await Order.findById(orderId);

        if (order) {
          order.paymentStatus = "Paid";
          await order.save();

          // send email
          await sendOrderConfirmation(order.customerDetails.email, order);
          console.log(`✅ Order ${order._id} marked as paid and email sent`);
        }
      } catch (err) {
        console.error("❌ Failed to update order or send email:", err);
      }
    }

    res.json({ received: true });
  }
);

module.exports = router;
