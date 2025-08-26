// backend/Routes/SearchRouter.js
const express = require("express");
const Product = require("../Models/Product"); // adjust path if needed
const Order = require("../Models/Order");     // adjust path if needed

const router = express.Router();

// Search endpoint
router.get("/", async (req, res) => {
  try {
    const query = req.query.q; // search term from frontend

    if (!query) {
      return res.status(400).json({ success: false, message: "No search query provided" });
    }

    // Example: Search in products by name and in orders by customer name
    const products = await Product.find({
      name: { $regex: query, $options: "i" }
    });

    const orders = await Order.find({
      "customerDetails.name": { $regex: query, $options: "i" }
    });

    res.json({ success: true, products, orders });
  } catch (err) {
    console.error("Search error:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

module.exports = router;
