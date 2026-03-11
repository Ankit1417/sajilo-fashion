const express = require("express");
const router = express.Router();

const sellerController = require("../controllers/sellerController");

router.post("/apply", sellerController.applySeller);

router.get("/applications", sellerController.getApplications);

router.put("/approve/:id", sellerController.approveSeller);

router.put("/reject/:id", sellerController.rejectSeller);

router.delete("/delete/:id", sellerController.deleteApplication);

router.get("/stats/:sellerId", sellerController.getSellerStats);

module.exports = router;
