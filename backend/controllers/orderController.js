const Order = require("../models/Order");
const Cart = require("../models/Cart");

exports.placeOrder = async (req, res) => {
  try {
    const { userId, address, paymentMethod } = req.body;

    const cartItems = await Cart.find({ userId }).populate("productId");

    const sellerGroups = {};

    cartItems.forEach((item) => {
      const sellerId = item.productId.sellerId.toString();

      if (!sellerGroups[sellerId]) {
        sellerGroups[sellerId] = [];
      }

      sellerGroups[sellerId].push(item);
    });

    const createdOrders = [];

    for (const sellerId in sellerGroups) {
      const items = sellerGroups[sellerId];

      let total = 0;

      const orderItems = items.map((item) => {
        total += item.productId.price * item.quantity;

        return {
          productId: item.productId._id,
          quantity: item.quantity,
          size: item.size,
          price: item.productId.price,
        };
      });

      const order = new Order({
        userId,
        sellerId,
        items: orderItems,
        totalAmount: total,
        address,
        paymentMethod,
        status: "Pending",
      });

      await order.save();

      createdOrders.push(order);
    }

    await Cart.deleteMany({ userId });

    res.json({
      message: "Orders placed successfully",
      orders: createdOrders,
    });
  } catch (err) {
    res.status(500).json({
      message: "Order failed",
    });
  }
};
exports.getSellerOrders = async (req, res) => {
  try {
    const { sellerId } = req.params;

    const orders = await Order.find({ sellerId })
      .populate("items.productId")
      .populate("userId");

    res.json(orders);
  } catch (err) {
    res.status(500).json({
      message: "Error fetching orders",
    });
  }
};

exports.getUserOrders = async (req, res) => {
  try {
    const { userId } = req.params;

    const orders = await Order.find({ userId }).populate("items.productId");

    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: "Error" });
  }
};

exports.updateOrderStatus = async (req, res) => {
  try {
    const { orderId, status } = req.body;

    const order = await Order.findById(orderId);

    order.status = status;

    await order.save();

    res.json(order);
  } catch (err) {
    res.status(500).json({
      message: "Error updating status",
    });
  }
};
