import test from "node:test";
import assert from "node:assert/strict";

import { createMemoryStorage } from "../../src/storage/memory.storage.js";

const sampleProducts = [
  {
    id: "product-1",
    name: "MacBook Pro",
    description: "Apple laptop",
    price: 2500000,
    category: "Electronics",
  },
  {
    id: "product-2",
    name: "iPhone 17",
    description: "Apple smartphone",
    price: 1500000,
    category: "Electronics",
  },
];

test("findAll should return all stored products", async () => {
  const storage = createMemoryStorage(sampleProducts);

  const products = await storage.findAll();

  assert.equal(products.length, 2);
  assert.deepEqual(products, sampleProducts);
});

test("findById should return a product when it exists", async () => {
  const storage = createMemoryStorage(sampleProducts);

  const product = await storage.findById("product-1");

  assert.deepEqual(product, sampleProducts[0]);
});

test("findById should return null when product does not exist", async () => {
  const storage = createMemoryStorage();

  const product = await storage.findById("unknown-id");

  assert.equal(product, null);
});

test("create should add a new product", async () => {
  const storage = createMemoryStorage();

  const newProduct = {
    id: "product-3",
    name: "iPad",
    description: "Apple tablet",
    price: 900000,
    category: "Electronics",
  };

  const createdProduct = await storage.create(newProduct);

  assert.deepEqual(createdProduct, newProduct);
  assert.equal((await storage.findAll()).length, 1);
});

test("update should modify an existing product", async () => {
  const storage = createMemoryStorage(sampleProducts);

  const updatedProduct = await storage.update("product-1", {
    price: 2700000,
  });

  assert.equal(updatedProduct.price, 2700000);
  assert.equal(updatedProduct.name, "MacBook Pro");
});

test("update should return null when product does not exist", async () => {
  const storage = createMemoryStorage();

  const result = await storage.update("unknown-id", {
    price: 1000,
  });

  assert.equal(result, null);
});

test("remove should delete and return an existing product", async () => {
  const storage = createMemoryStorage(sampleProducts);

  const deletedProduct = await storage.remove("product-1");

  assert.deepEqual(deletedProduct, sampleProducts[0]);
  assert.equal(await storage.findById("product-1"), null);
});

test("remove should return null when product does not exist", async () => {
  const storage = createMemoryStorage();

  const result = await storage.remove("unknown-id");

  assert.equal(result, null);
});

test("separate storage instances should maintain independent data", async () => {
  const developmentStorage = createMemoryStorage();
  const testStorage = createMemoryStorage();

  await testStorage.create(sampleProducts[0]);

  assert.equal((await developmentStorage.findAll()).length, 0);
  assert.equal((await testStorage.findAll()).length, 1);
});

test("storage should protect records from external mutations after creation", async () => {
  const storage = createMemoryStorage();

  const product = {
    id: "product-1",
    name: "MacBook Pro",
    price: 2500000,
  };

  await storage.create(product);

  product.price = 100;

  const storedProduct = await storage.findById(product.id);

  assert.equal(storedProduct.price, 2500000);
});

test("findById should return an independent copy", async () => {
  const storage = createMemoryStorage();

  await storage.create({
    id: "product-1",
    name: "MacBook Pro",
    price: 2500000,
  });

  const product = await storage.findById("product-1");

  product.price = 100;

  const storedProduct = await storage.findById("product-1");

  assert.equal(storedProduct.price, 2500000);
});

test("findAll should return independent copies", async () => {
  const storage = createMemoryStorage();

  await storage.create({
    id: "product-1",
    name: "MacBook Pro",
    price: 2500000,
  });

  const products = await storage.findAll();

  products[0].price = 100;

  const storedProduct = await storage.findById("product-1");

  assert.equal(storedProduct.price, 2500000);
});

test("storage should protect initial records from external mutations", async () => {
  const product = {
    id: "product-1",
    name: "MacBook Pro",
    price: 2500000,
  };

  const storage = createMemoryStorage([product]);

  product.price = 100;

  const storedProduct = await storage.findById(product.id);

  assert.equal(storedProduct.price, 2500000);
});

test("create should return an independent copy", async () => {
  const storage = createMemoryStorage();

  const createdProduct = await storage.create({
    id: "product-1",
    name: "MacBook Pro",
    price: 2500000,
  });

  createdProduct.price = 100;

  const storedProduct = await storage.findById("product-1");

  assert.equal(storedProduct.price, 2500000);
});

test("update should return an independent copy", async () => {
  const storage = createMemoryStorage();

  await storage.create({
    id: "product-1",
    name: "MacBook Pro",
    price: 2500000,
  });

  const updatedProduct = await storage.update("product-1", {
    price: 2700000,
  });

  updatedProduct.price = 100;

  const storedProduct = await storage.findById("product-1");

  assert.equal(storedProduct.price, 2700000);
});

test("storage should protect nested objects from external mutations", async () => {
  const storage = createMemoryStorage();

  const product = {
    id: "product-1",
    name: "MacBook Pro",
    specifications: {
      ram: 16,
      storage: 512,
    },
  };

  await storage.create(product);

  product.specifications.ram = 32;

  const storedProduct = await storage.findById("product-1");

  assert.equal(storedProduct.specifications.ram, 16);

  storedProduct.specifications.ram = 64;

  const retrievedProduct = await storage.findById("product-1");

  assert.equal(retrievedProduct.specifications.ram, 16);
});

test("update should protect nested input objects", async () => {
  const storage = createMemoryStorage();

  await storage.create({
    id: "product-1",
    name: "MacBook Pro",
  });

  const updates = {
    specifications: {
      ram: 32,
      storage: 512,
    },
  };

  await storage.update("product-1", updates);

  updates.specifications.ram = 64;

  const product = await storage.findById("product-1");

  assert.equal(product.specifications.ram, 32);
});
