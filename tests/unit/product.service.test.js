import test from "node:test";
import assert from "node:assert/strict";

import { createMemoryStorage } from "../../src/storage/memory.storage.js";
import { createProductService } from "../../src/services/product.service.js";

const sampleProduct = {
  name: "MacBook Pro",
  description: "Apple laptop",
  price: 2500000,
  category: "Electronics",
};

function setup() {
  const storage = createMemoryStorage();
  const service = createProductService(storage);

  return { storage, service };
}

test("should create a product", async () => {
  const { service, storage } = setup();

  const product = await service.createProduct(sampleProduct);

  assert.ok(product.id);
  assert.equal(product.name, sampleProduct.name);
  assert.equal(product.description, sampleProduct.description);
  assert.equal(product.price, sampleProduct.price);
  assert.equal(product.category, sampleProduct.category);
  assert.ok(product.createdAt);
  assert.equal(product.createdAt, product.updatedAt);

  assert.deepEqual(await storage.findById(product.id), product);
});

test("should retrieve all products", async () => {
  const { service } = setup();

  await service.createProduct(sampleProduct);

  await service.createProduct({
    ...sampleProduct,
    name: "iPhone",
  });

  const products = await service.getProducts();

  assert.equal(products.length, 2);
});

test("should retrieve a product by ID", async () => {
  const { service } = setup();

  const createdProduct = await service.createProduct(sampleProduct);

  const product = await service.getProductById(createdProduct.id);

  assert.deepEqual(product, createdProduct);
});

test("should return null when product does not exist", async () => {
  const { service } = setup();

  const product = await service.getProductById("unknown-id");

  assert.equal(product, null);
});

test("should update an existing product", async () => {
  const { service } = setup();

  const product = await service.createProduct(sampleProduct);

  const updatedProduct = await service.updateProduct(product.id, {
    price: 2700000,
  });

  assert.equal(updatedProduct.price, 2700000);
  assert.equal(updatedProduct.name, product.name);
  assert.equal(updatedProduct.createdAt, product.createdAt);
  assert.equal(updatedProduct.id, product.id);

  assert.deepEqual(await service.getProductById(product.id), updatedProduct);
});

test("should return null when updating a nonexistent product", async () => {
  const { service } = setup();

  const result = await service.updateProduct("unknown-id", {
    price: 1000,
  });

  assert.equal(result, null);
});

test("should delete an existing product", async () => {
  const { service } = setup();

  const product = await service.createProduct(sampleProduct);

  const deletedProduct = await service.deleteProduct(product.id);

  assert.deepEqual(deletedProduct, product);
  assert.equal(await service.getProductById(product.id), null);
});

test("should return null when deleting a nonexistent product", async () => {
  const { service } = setup();

  const result = await service.deleteProduct("unknown-id");

  assert.equal(result, null);
});

test("should protect system-managed fields during creation", async () => {
  const { service } = setup();

  const product = await service.createProduct({
    ...sampleProduct,
    id: "client-controlled-id",
    createdAt: "fake-created-date",
    updatedAt: "fake-updated-date",
    isAdmin: true,
  });

  assert.notEqual(product.id, "client-controlled-id");
  assert.notEqual(product.createdAt, "fake-created-date");
  assert.notEqual(product.updatedAt, "fake-updated-date");
  assert.equal(Object.hasOwn(product, "isAdmin"), false);
});

test("should protect system-managed fields during updates", async () => {
  const { service } = setup();

  const product = await service.createProduct(sampleProduct);

  const updatedProduct = await service.updateProduct(product.id, {
    id: "modified-id",
    createdAt: "fake-created-date",
    updatedAt: "fake-updated-date",
    price: 3000000,
    isAdmin: true,
  });

  assert.equal(updatedProduct.id, product.id);
  assert.equal(updatedProduct.createdAt, product.createdAt);
  assert.notEqual(updatedProduct.updatedAt, "fake-updated-date");
  assert.equal(updatedProduct.price, 3000000);
  assert.equal(Object.hasOwn(updatedProduct, "isAdmin"), false);
});
