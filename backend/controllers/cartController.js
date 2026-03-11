const Cart = require("../models/Cart");

exports.addToCart = async (req, res) => {
  try {
    const { userId, productId, size, quantity } = req.body;

    let existing = await Cart.findOne({
      userId,
      productId,
      size,
    });

    if (existing) {
      existing.quantity += quantity;

      await existing.save();

      return res.json(existing);
    }

    const cart = new Cart({
      userId,
      productId,
      size,
      quantity,
    });

    await cart.save();

    res.json(cart);
  } catch (err) {
    res.status(500).json({
      message: "Error adding to cart",
    });
  }
};

exports.getCart = async (req, res) => {
  try {
    const { userId } = req.params;

    const cartItems = await Cart.find({ userId }).populate("productId");

    res.json(cartItems);
  } catch (err) {
    res.status(500).json({
      message: "Error fetching cart",
    });
  }
};

exports.updateCart = async (req,res)=>{
  try{

    const {cartId,quantity} = req.body;

    const item = await Cart.findById(cartId);

    item.quantity = quantity;

    await item.save();

    res.json(item);

  }catch(err){

    res.status(500).json({message:"Error updating cart"});

  }
};

exports.removeItem = async (req,res)=>{
  try{

    const {cartId} = req.params;

    await Cart.findByIdAndDelete(cartId);

    res.json({message:"Item removed"});

  }catch(err){

    res.status(500).json({message:"Error removing item"});

  }
};
