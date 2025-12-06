const express = require('express');
const router = express.Router();
const orderController = require('../controllers/order.controller');
const auth = require('../middleware/auth.middleware');

// ✅ Create new order (Protected)
router.post('/create', auth, orderController.createOrder);

// ✅ Get all orders
router.get('/all', orderController.getAllOrders);

// ✅ Get order by ID
router.get('/:id', orderController.getOrderById);

// ✅ Update order by ID
router.put('/:id', orderController.updateOrder);

// ✅ Delete order by ID
router.delete('/:id', orderController.deleteOrder);

module.exports = router;