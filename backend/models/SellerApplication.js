const mongoose = require("mongoose");

const sellerApplicationSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },

  shopName: String,
  ownerName: String,
  phone: String,
  address: String,
  identityNumber: String,
  description: String,

  status: {
    type: String,
    enum: ["pending", "approved", "rejected"],
    default: "pending",
  },

  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("SellerApplication", sellerApplicationSchema);
