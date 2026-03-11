const mongoose = require("mongoose");
const SellerApplication = require("../models/SellerApplication");
const User = require("../models/User");
const Product = require("../models/Product");
const Order = require("../models/Order");

exports.applySeller = async (req, res) => {
  try {
    const {
      userId,
      shopName,
      ownerName,
      phone,
      address,
      identityNumber,
      description,
    } = req.body;

    // Check existing application
    const existingApplication = await SellerApplication.findOne({ userId });

    if (existingApplication) {
      if (existingApplication.status === "pending") {
        return res.status(400).json({
          message: "Your application is already under review.",
        });
      }

      if (existingApplication.status === "approved") {
        return res.status(400).json({
          message: "You are already a seller.",
        });
      }
    }

    const application = new SellerApplication({
      userId,
      shopName,
      ownerName,
      phone,
      address,
      identityNumber,
      description,
    });

    await application.save();

    res.json({
      message: "Application submitted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Error submitting application",
    });
  }
};

exports.getApplications = async (req, res) => {
  try {
    const apps = await SellerApplication.find().populate("userId");

    res.json(apps);
  } catch (error) {
    res.status(500).json({
      message: "Error fetching applications",
    });
  }
};

exports.approveSeller = async (req, res) => {
  try {
    const { id } = req.params;

    const application = await SellerApplication.findById(id);

    if (!application) {
      return res.status(404).json({
        message: "Application not found",
      });
    }

    application.status = "approved";
    await application.save();

    await User.findByIdAndUpdate(application.userId, { role: "seller" });

    res.json({
      message: "Seller approved successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Error approving seller",
    });
  }
};

exports.rejectSeller = async (req, res) => {
  try {
    const { id } = req.params;

    await SellerApplication.findByIdAndUpdate(id, { status: "rejected" });

    res.json({
      message: "Application rejected",
    });
  } catch (error) {
    res.status(500).json({
      message: "Error rejecting seller",
    });
  }
};

exports.deleteApplication = async (req, res) => {
  try {
    const { id } = req.params;

    await SellerApplication.findByIdAndDelete(id);

    res.json({
      message: "Application deleted",
    });
  } catch (err) {
    res.status(500).json({
      message: "Error deleting application",
    });
  }
};

exports.getSellerStats = async (req, res) => {
  try {
    const sellerId = new mongoose.Types.ObjectId(req.params.sellerId);

    // PRODUCTS
    const products = await Product.find({ sellerId });

    const totalProducts = products.length;

    const totalStock = products.reduce((sum, p) => sum + p.stock, 0);

    const lowStock = products.filter((p) => p.stock < 5).length;

    // ORDERS
    const orders = await Order.find({ sellerId });

    const totalOrders = orders.length;

    const pendingOrders = orders.filter((o) => o.status === "Pending").length;

    const shippedOrders = orders.filter((o) => o.status === "Shipped").length;

    const deliveredOrders = orders.filter(
      (o) => o.status === "Delivered",
    ).length;

    // EARNINGS
    let totalEarnings = 0;

    orders.forEach((order) => {
      if (order.status === "Delivered") {
        order.items.forEach((item) => {
          totalEarnings += item.price * item.quantity;
        });
      }
    });

    res.json({
      totalProducts,
      totalStock,
      lowStock,
      totalOrders,
      pendingOrders,
      shippedOrders,
      deliveredOrders,
      totalEarnings,
    });
  } catch (err) {
    res.status(500).json({
      message: "Error fetching seller stats",
    });
  }
};
