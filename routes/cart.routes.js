const express = require("express");
const router = express.Router();
const { addToCart, getCart, removeFromCart } = require("../controllers/cart.controller");

router.post("/add", addToCart);       // Add to cart
router.get("/:userId", getCart);      // Get user's cart
router.post("/remove", removeFromCart); // Remove item from cart

module.exports = router;