import { randomUUID } from "node:crypto";

export function createProductService(productStorage) {
  async function getProducts() {
    return productStorage.findAll();
  }

  async function createProduct(productData) {
    const now = new Date().toISOString();

    const product = {
      id: randomUUID(),
      name: productData.name,
      description: productData.description,
      price: productData.price,
      category: productData.category,
      createdAt: now,
      updatedAt: now,
    };

    return productStorage.create(product);
  }

  async function getProductById(id) {
    return productStorage.findById(id);
  }

  async function updateProduct(id, updates) {
    const existingProduct = await productStorage.findById(id);

    if (!existingProduct) return null;

    const allowedUpdates = {
      name: updates.name,
      description: updates.description,
      price: updates.price,
      category: updates.category,
    };

    const filteredUpdates = Object.fromEntries(
      Object.entries(allowedUpdates).filter(([, value]) => value !== undefined),
    );

    return productStorage.update(id, {
      ...filteredUpdates,
      updatedAt: new Date().toISOString(),
    });
  }

  async function deleteProduct(id) {
    return productStorage.remove(id);
  }

  return {
    getProducts,
    createProduct,
    getProductById,
    updateProduct,
    deleteProduct,
  };
}
