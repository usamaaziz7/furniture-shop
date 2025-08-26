// Controllers/OrderController.js
const Order = require('../Models/Order');
const Cart = require('../Models/Cart');
const { sendOrderConfirmation, sendShippedNotification, sendDeliveredNotification } = require('../utils/emailService');

// Create a new order
exports.createOrder = async (req, res) => {
  try {
    const { products, totalAmount, customerDetails, paymentMethod } = req.body;
    const userId = req.user?._id;

    console.log("=== ORDER CREATION DEBUG ===");
    console.log("Received paymentMethod:", paymentMethod);
    console.log("Full request body:", JSON.stringify(req.body, null, 2));

    if (!userId) {
      return res.status(401).json({ success: false, message: 'Unauthorized' });
    }

    // Validate customer details
    if (
      !customerDetails ||
      !customerDetails.name ||
      !customerDetails.email ||
      !customerDetails.phone ||
      !customerDetails.city ||
      !customerDetails.address
    ) {
      return res.status(400).json({ success: false, message: 'All customer details are required.' });
    }

    if (!paymentMethod) {
      return res.status(400).json({ success: false, message: 'Payment method is required.' });
    }

    // ✅ Online/Stripe Payment Flow - Create order and let Stripe handle payment
    if (paymentMethod === "Online" || paymentMethod === "Stripe" || paymentMethod === "Online Payment") {
      const order = new Order({
        userId,
        products,
        totalAmount,
        customerDetails,
        paymentMethod: "Online", // Always save as "Online" in DB to match schema
        paymentStatus: "Pending",
      });

      const savedOrder = await order.save();
      console.log("Order saved with paymentMethod:", savedOrder.paymentMethod);

      // Clear cart after creating order
      const cart = await Cart.findOne({ userId });
      if (cart) {
        cart.items = [];
        await cart.save();
      }

      // Send email confirmation for online payments too
      try {
        await sendOrderConfirmation(customerDetails.email, savedOrder);
        console.log("Email sent successfully for online payment order");
      } catch (emailErr) {
        console.error("Email sending failed for online payment:", emailErr);
      }

      return res.status(201).json({ success: true, order: savedOrder });
    }

    // ✅ Cash on Delivery Flow
    if (paymentMethod === "Cash on Delivery") {
      const order = new Order({
        userId,
        products,
        totalAmount,
        customerDetails,
        paymentMethod: "Cash on Delivery",
        paymentStatus: "Pending",
      });

      const savedOrder = await order.save();
      console.log("Order saved with paymentMethod:", savedOrder.paymentMethod);

      // Clear cart
      const cart = await Cart.findOne({ userId });
      if (cart) {
        cart.items = [];
        await cart.save();
      }

      // Send email confirmation
      try {
        await sendOrderConfirmation(customerDetails.email, savedOrder);
      } catch (emailErr) {
        console.error("Email sending failed:", emailErr);
      }

      return res.status(201).json({ success: true, order: savedOrder });
    }

    // If payment method is not recognized
    return res.status(400).json({ 
      success: false, 
      message: `Invalid payment method: ${paymentMethod}. Allowed values: Cash on Delivery, Online, Online Payment, Stripe` 
    });

  } catch (err) {
    console.error("Order creation error:", err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// Get all orders
exports.getOrders = async (req, res) => {
  try {
    const orders = await Order.find().populate('userId');
    res.status(200).json({ success: true, orders });
  } catch (err) {
    console.error("Get orders error:", err); 
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};

// Update order status
exports.updateOrderStatus = async (req, res) => {
  try {
    const { status, paymentStatus } = req.body;
    const orderId = req.params.id;

    console.log(`=== STATUS UPDATE DEBUG ===`);
    console.log(`Order ID: ${orderId}`);
    console.log(`New status: ${status}`);

    // Get the current order to compare status change
    const currentOrder = await Order.findById(orderId).populate('products.productId');
    if (!currentOrder) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }

    const previousStatus = currentOrder.status;
    console.log(`Previous status: ${previousStatus}`);
    
    // Update the order
    const order = await Order.findByIdAndUpdate(
      orderId,
      { status, paymentStatus },
      { new: true }
    ).populate('products.productId');

    console.log(`Order status changed from "${previousStatus}" to "${status}"`);

    // Send email notification for specific status changes
    if (status !== previousStatus) {
      try {
        if (status === "Shipped" && previousStatus === "Pending") {
          // Send shipped email
          await sendShippedNotification(currentOrder.customerDetails.email, order);
          console.log("Shipped email sent successfully");
        } else if (status === "Delivered" && previousStatus === "Shipped") {
          // Send delivered email
          await sendDeliveredNotification(currentOrder.customerDetails.email, order);
          console.log("Delivered email sent successfully");
        }
        // You can add more status change emails here
        // else if (status === "Cancelled") {
        //   await sendCancelledNotification(currentOrder.customerDetails.email, order);
        // }
      } catch (emailErr) {
        console.error("Email sending failed for status update:", emailErr);
        // Don't fail the status update if email fails
      }
    }

    res.status(200).json({ success: true, order });
  } catch (err) {
    console.error("Update order error:", err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// Delete order
exports.deleteOrder = async (req, res) => {
  try {
    const order = await Order.findByIdAndDelete(req.params.id);
    if (!order) return res.status(404).json({ success: false, message: 'Order not found' });
    res.status(200).json({ success: true, message: 'Order deleted' });
  } catch (err) {
    console.error("Delete order error:", err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// Get logged-in user orders
exports.getUserOrders = async (req, res) => {
  try {
    const userId = req.user?._id;
    if (!userId) {
      return res.status(401).json({ success: false, message: "Unauthorized" });
    }

    const orders = await Order.find({ userId }).sort({ createdAt: -1 });
    res.status(200).json({ success: true, orders });
  } catch (err) {
    console.error("Get user orders error:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};