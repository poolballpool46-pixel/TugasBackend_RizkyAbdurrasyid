const express = require("express");
const router = express.Router();
const { validateProduct, validateUpdate } = require("../middleware/validate");
const {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} = require("../controllers/productController");

router.get("/", getAllProducts);
router.get("/:id", getProductById);
router.post("/", validateProduct, createProduct);
router.put("/:id", validateUpdate, updateProduct);
router.delete("/:id", deleteProduct);

module.exports = router;
