const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  name: String,

  price: Number,

  category: String, // Men Women Unisex

  style: String, // Traditional Casual Streetwear

  sizes: [String],

  stock: Number,

  images: [String],

  sellerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },

  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Product", productSchema);
