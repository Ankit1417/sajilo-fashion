const Product = require("../models/Product");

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
    const { id } = req.params;

    await Product.findByIdAndDelete(id);

    res.json({
      message: "Product deleted",
    });
  } catch (err) {
    res.status(500).json({
      message: "Error deleting product",
    });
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
