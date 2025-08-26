const express = require('express');
const router = express.Router();
const {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
  addReview,
  getProductsByCategory
} = require('../Controllers/ProductController');

// Use :category param (not :categoryName) to match frontend URL param
router.get('/category/:category', getProductsByCategory);

router.post('/', createProduct);
router.get('/', getProducts);
router.get('/:id', getProductById);
router.put('/:id', updateProduct);
router.delete('/:id', deleteProduct);
router.post('/:productId/reviews', addReview);

module.exports = router;


