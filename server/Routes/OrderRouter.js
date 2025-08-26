const express = require('express');
const verifyUser = require('../Middlewares/verifyUser');

const router = express.Router();
const {
  createOrder,
  getOrders,
  updateOrderStatus,
  deleteOrder,
  getUserOrders
} = require('../Controllers/OrderController');

router.post('/', verifyUser, createOrder);
router.get('/',verifyUser, getOrders);
router.get('/my-orders', verifyUser, getUserOrders);
router.put('/:id', verifyUser,updateOrderStatus);
router.delete('/:id',verifyUser, deleteOrder);

module.exports = router;
