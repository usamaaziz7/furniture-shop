const express = require('express');
const router = express.Router();

const cartController = require('../Controllers/CartController');
const verifyUser = require('../Middlewares/verifyUser');

// Protect all routes with verifyUser middleware
router.use(verifyUser);

router.post('/add', cartController.addToCart);
router.get('/', cartController.getCart);
router.put('/update', cartController.updateQuantity);
router.delete('/remove', cartController.removeItem);
router.delete('/clear', cartController.clearCart);

module.exports = router;


