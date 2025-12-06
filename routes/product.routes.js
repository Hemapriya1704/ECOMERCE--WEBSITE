const express = require("express");
const router = express.Router();
const {
  createProduct,
  getAllProducts,
  getProductById,
  updateProduct, // ✅ Import the update controller
} = require("../controllers/product.controller");

// Create Product (POST)
router.post("/", createProduct);

// Get All Products (GET)
router.get("/", getAllProducts);

// Get Product by ID (GET)
router.get("/:id", getProductById);

// ✅ Update Product by ID (PUT)
router.put("/:id", updateProduct);

module.exports = router;