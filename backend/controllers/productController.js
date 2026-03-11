const Product = require("../models/Product");
const fs = require("fs");
const path = require("path");

exports.addProduct = async (req, res) => {
  try {
    const { name, price, category, style, sizes, stock, sellerId } = req.body;

    const product = new Product({
      name,
      price,
      category,
      style,
      sizes: JSON.parse(sizes),
      stock,
      sellerId,
      images: req.files.map((file) => file.filename),
    });

    await product.save();

    res.json({
      message: "Product added successfully",
    });
  } catch (err) {
    res.status(500).json({
      message: "Error adding product",
    });
  }
};

exports.getSellerProducts = async (req, res) => {
  try {
    const { sellerId } = req.params;

    const products = await Product.find({ sellerId });

    res.json(products);
  } catch (err) {
    res.status(500).json({
      message: "Error fetching products",
    });
  }
};

exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    // Delete images from uploads folder
    product.images.forEach((img) => {
      const imagePath = path.join(__dirname, "../uploads", img);

      if (fs.existsSync(imagePath)) {
        fs.unlinkSync(imagePath);
      }
    });

    // Delete product from database
    await Product.findByIdAndDelete(req.params.id);

    res.json({ message: "Product deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

exports.updateProduct = async (req, res) => {
  try {
    const { id } = req.params;

    const updateData = {
      name: req.body.name,
      price: req.body.price,
      category: req.body.category,
      style: req.body.style,
      stock: req.body.stock,
      sizes: JSON.parse(req.body.sizes),
    };

    // If new images uploaded
    if (req.files && req.files.length > 0) {
      updateData.images = req.files.map((file) => file.filename);
    }

    await Product.findByIdAndUpdate(id, updateData);

    res.json({
      message: "Product updated successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Error updating product",
    });
  }
};

exports.getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    res.json(product);
  } catch (error) {
    res.status(500).json({
      message: "Error fetching product",
    });
  }
};

exports.getAllProducts = async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });

    res.json(products);
  } catch (error) {
    res.status(500).json({
      message: "Error fetching products",
    });
  }
};

exports.getSellerStats = async (req, res) => {
  try {
    const sellerId = req.params.sellerId;

    const totalProducts = await Product.countDocuments({ sellerId });

    const products = await Product.find({ sellerId });

    const totalStock = products.reduce((sum, p) => sum + p.stock, 0);

    const lowStock = products.filter((p) => p.stock < 5).length;

    res.json({
      totalProducts,
      totalStock,
      lowStock,
    });
  } catch (err) {
    res.status(500).json({
      message: "Error fetching seller stats",
    });
  }
};

exports.getMenProducts = async (req, res) => {
  const products = await Product.find({
    $or: [{ category: "Men" }, { category: "Unisex" }],
  }).sort({ createdAt: -1 });

  res.json(products);
};

exports.getWomenProducts = async (req, res) => {
  const products = await Product.find({
    $or: [{ category: "Women" }, { category: "Unisex" }],
  }).sort({ createdAt: -1 });

  res.json(products);
};

exports.getTraditionalProducts = async (req, res) => {
  const products = await Product.find({
    style: "Traditional",
  }).sort({ createdAt: -1 });

  res.json(products);
};

exports.getNewArrivals = async (req, res) => {
  const fifteenDaysAgo = new Date();

  fifteenDaysAgo.setDate(fifteenDaysAgo.getDate() - 15);

  const products = await Product.find({
    createdAt: { $gte: fifteenDaysAgo },
  }).sort({ createdAt: -1 });

  res.json(products);
};

exports.searchProducts = async (req, res) => {
  const query = req.params.query;

  const words = query.split(" ");

  const conditions = words.map((word) => ({
    $or: [
      { name: { $regex: word, $options: "i" } },
      { category: { $regex: word, $options: "i" } },
      { style: { $regex: word, $options: "i" } },
    ],
  }));

  const products = await Product.find({
    $and: conditions,
  }).limit(20);

  res.json(products);
};
