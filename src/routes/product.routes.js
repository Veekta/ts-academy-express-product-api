import express from "express";

import {
  validateCreateProduct,
  validateUpdateProduct,
} from "../middleware/product-validation.middleware.js";

export function createProductRouter(productController) {
  const router = express.Router();

  router.get("/", productController.getProducts);

  router.post("/", validateCreateProduct, productController.createProduct);

  router.get("/:id", productController.getProductById);

  router.patch("/:id", validateUpdateProduct, productController.updateProduct);

  router.delete("/:id", productController.deleteProduct);

  return router;
}
