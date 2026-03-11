const express = require("express");
const router = express.Router();

const upload = require("../middleware/upload");

const productController = require("../controllers/productController");

router.post("/add", upload.array("images", 6), productController.addProduct);

router.get("/seller/:sellerId", productController.getSellerProducts);

router.delete("/delete/:id", productController.deleteProduct);

router.delete("/delete/:id", productController.deleteProduct);

router.put(
  "/update/:id",
  upload.array("images", 6),
  productController.updateProduct,
);

router.get("/product/:id", productController.getProductById);

router.get("/men", productController.getMenProducts);

router.get("/women", productController.getWomenProducts);

router.get("/traditional", productController.getTraditionalProducts);

router.get("/new-arrivals", productController.getNewArrivals);

router.get("/seller-stats/:sellerId", productController.getSellerStats);

router.get("/all", productController.getAllProducts);

router.get("/:id", productController.getProductById);

router.get('/search/:query', productController.searchProducts);

module.exports = router;
