const express = require("express");
const router = express.Router();
const adminController = require("../controllers/admin.controller");
const User = require('../models/User');

// Admin login
router.post("/login", adminController.login);

// Add product
router.post("/add-product", adminController.addProduct);

// View all orders
router.get("/orders", adminController.viewOrders);

// View all customers (using controller)
router.get("/customers", adminController.viewCustomers);

// (Optional) Direct DB query for customers — REMOVE if already handled above
// router.get('/customers', async (req, res) => {
//   try {
//     const users = await User.find({}, { password: 0 }); // Exclude password
//     res.status(200).json(users);
//   } catch (error) {
//     res.status(500).json({ message: 'Error fetching users' });
//   }
// });

module.exports = router;