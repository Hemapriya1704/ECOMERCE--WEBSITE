const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    default: "",
  },
  price: {
    type: Number,
    required: true,
  },
  stock: {
    type: Number,
    default: 1,
  },
  image: {
    type: String, // Store the image URL
    default: "",  // Optional, you can add a placeholder later
  }
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);
