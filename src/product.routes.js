const express = require("express");
const products = require("./products");
const { blockSpecialBrand } = require("./middleware");

const router = express.Router();

router.get("/products", (req, res) => {
  res.json(products);
});

router.get("/products/by-id/:id", (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id < 1) {
    return res.status(400).json({ error: "Invalid product id" });
  }

  const product = products.find((item) => item.id === id);

  if (!product) {
    return res.status(404).json({ error: "Product not found" });
  }

  res.json(product);
});

router.get("/products/:brand", blockSpecialBrand, (req, res) => {
  const { brand } = req.params;

  const filteredProducts = products.filter(
    (product) => product.brand === brand,
  );

  res.json(filteredProducts);
});

router.get("/productswitherror", (req, res, next) => {
  const error = new Error("processing error");
  error.statusCode = 400;
  next(error);
});

module.exports = router;
