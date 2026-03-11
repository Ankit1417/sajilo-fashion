const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
{
  name: String,

  email: {
    type: String,
    unique: true,
  },

  phone: {
    type: String,
    default: ""
  },

  wishlist: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
    },
  ],

  password: String,

  role: {
    type: String,
    enum: ["user", "seller", "admin"],
    default: "user",
  },
},
{ timestamps: true } // ⭐ this creates createdAt automatically
);

module.exports = mongoose.model("User", userSchema);