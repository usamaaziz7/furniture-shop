const express = require("express");
const { addReview, getReviewsByProduct } = require("../Controllers/ReviewController");
const { verifyUser } = require("../Middlewares/AuthMiddleware"); // your middleware

const router = express.Router();

// Add a new review (authenticated user)
router.post("/", verifyUser, addReview);

// Get all reviews for a specific product (public)
router.get("/:productId", getReviewsByProduct);

module.exports = router;


