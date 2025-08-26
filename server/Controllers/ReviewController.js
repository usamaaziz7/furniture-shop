const Review = require("../Models/Review");
const User = require("../Models/User");

// Add a review
const addReview = async (req, res) => {
  try {
    const { productId, rating, comment } = req.body;

    if (!productId || !rating || !comment) {
      return res.status(400).json({ success: false, message: "All fields are required" });
    }

    const review = new Review({
      productId,
      userId: req.user._id, // from logged-in user
      rating,
      comment,
    });

    const savedReview = await review.save();
    res.status(201).json({ success: true, message: "Review added successfully", review: savedReview });
  } catch (err) {
    console.error("Error in addReview:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// Get reviews for a specific product
const getReviewsByProduct = async (req, res) => {
  try {
    const { productId } = req.params;
    if (!productId) return res.status(400).json({ success: false, message: "Product ID is required" });

    const reviews = await Review.find({ productId })
      .populate("userId", "name") // Only populate the user's name
      .sort({ createdAt: -1 });

    res.status(200).json({ success: true, reviews });
  } catch (err) {
    console.error("Error in getReviewsByProduct:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

module.exports = { addReview, getReviewsByProduct };

