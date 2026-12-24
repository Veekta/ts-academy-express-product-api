import express from "express";
import { createProductRouter } from "./routes/product.routes.js";
import { errorMiddleware } from "./middleware/error.middleware.js";
import { HttpError } from "./utils/http-error.js";

export function createApp(productController) {
  const app = express();

  app.disable("x-powered-by");

  app.use(express.json({ limit: "1mb" }));

  app.get("/health", (req, res) => {
    return res.status(200).json({
      status: "ok",
    });
  });

  const productRouter = createProductRouter(productController);

  app.use("/api/products", productRouter);

  app.use((req, res, next) => {
    next(new HttpError("Route not found", 404));
  });

  app.use(errorMiddleware);

  return app;
}
