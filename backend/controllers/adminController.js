const User = require("../models/User");
const Product = require("../models/Product");
const SellerApplication = require("../models/SellerApplication");

exports.getDashboardStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();

    const totalSellers = await User.countDocuments({ role: "seller" });

    const totalProducts = await Product.countDocuments();

    const pendingSellers = await SellerApplication.countDocuments({
      status: "pending",
    });

    res.json({
      totalUsers,
      totalSellers,
      totalProducts,
      pendingSellers,
    });
  } catch (err) {
    res.status(500).json({
      message: "Error fetching dashboard stats",
    });
  }
};
