import { createApp } from "./app.js";
import { createMemoryStorage } from "./storage/memory.storage.js";
import { createProductService } from "./services/product.service.js";
import { createProductController } from "./controllers/product.controller.js";

const PORT = process.env.PORT || 3000;

const productStorage = createMemoryStorage();

const productService = createProductService(productStorage);

const productController = createProductController(productService);

const app = createApp(productController);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
