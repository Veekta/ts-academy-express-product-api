import test from "node:test";
import assert from "node:assert/strict";
import { once } from "node:events";

import { createApp } from "../../src/app.js";
import { createMemoryStorage } from "../../src/storage/memory.storage.js";
import { createProductService } from "../../src/services/product.service.js";
import { createProductController } from "../../src/controllers/product.controller.js";

const sampleProduct = {
  name: "MacBook Pro",
  description: "Apple laptop",
  price: 2500000,
  category: "Electronics",
};

async function setup(t, storage = createMemoryStorage()) {
  const service = createProductService(storage);
  const controller = createProductController(service);

  const app = createApp(controller);

  const server = app.listen(0, "127.0.0.1");

  t.after(async () => {
    await new Promise((resolve, reject) => {
      server.close((error) => {
        if (error) reject(error);
        else resolve();
      });
    });
  });

  await once(server, "listening");

  const { port } = server.address();

  const baseUrl = `http://127.0.0.1:${port}`;

  return { baseUrl, storage };
}

async function createTestProduct(baseUrl, data = sampleProduct) {
  const response = await fetch(`${baseUrl}/api/products`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  assert.equal(response.status, 201);

  return response.json();
}

test("GET /health should return 200", async (t) => {
  const { baseUrl } = await setup(t);

  const response = await fetch(`${baseUrl}/health`);
  const body = await response.json();

  assert.equal(response.status, 200);
  assert.deepEqual(body, { status: "ok" });
});

test("GET /api/products should return an empty array", async (t) => {
  const { baseUrl } = await setup(t);

  const response = await fetch(`${baseUrl}/api/products`);
  const body = await response.json();

  assert.equal(response.status, 200);
  assert.deepEqual(body, []);
});

test("POST /api/products should create a product", async (t) => {
  const { baseUrl, storage } = await setup(t);

  const response = await fetch(`${baseUrl}/api/products`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(sampleProduct),
  });

  const product = await response.json();

  assert.equal(response.status, 201);
  assert.ok(product.id);
  assert.equal(product.name, sampleProduct.name);
  assert.equal(product.description, sampleProduct.description);
  assert.equal(product.price, sampleProduct.price);
  assert.equal(product.category, sampleProduct.category);
  assert.ok(product.createdAt);
  assert.equal(product.createdAt, product.updatedAt);

  assert.deepEqual(await storage.findById(product.id), product);
});

test("GET /api/products/:id should retrieve a product", async (t) => {
  const { baseUrl } = await setup(t);

  const createdProduct = await createTestProduct(baseUrl);

  const response = await fetch(`${baseUrl}/api/products/${createdProduct.id}`);

  const product = await response.json();

  assert.equal(response.status, 200);
  assert.deepEqual(product, createdProduct);
});

test("PATCH /api/products/:id should update a product", async (t) => {
  const { baseUrl, storage } = await setup(t);

  const createdProduct = await createTestProduct(baseUrl);

  const response = await fetch(`${baseUrl}/api/products/${createdProduct.id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      price: 2700000,
    }),
  });

  const updatedProduct = await response.json();

  assert.equal(response.status, 200);
  assert.equal(updatedProduct.price, 2700000);
  assert.equal(updatedProduct.id, createdProduct.id);
  assert.equal(updatedProduct.name, createdProduct.name);
  assert.equal(updatedProduct.description, createdProduct.description);
  assert.equal(updatedProduct.category, createdProduct.category);
  assert.equal(updatedProduct.createdAt, createdProduct.createdAt);

  assert.ok(
    Date.parse(updatedProduct.updatedAt) >=
      Date.parse(createdProduct.updatedAt),
  );

  assert.deepEqual(await storage.findById(createdProduct.id), updatedProduct);
});

test("DELETE /api/products/:id should delete a product", async (t) => {
  const { baseUrl, storage } = await setup(t);

  const createdProduct = await createTestProduct(baseUrl);

  const response = await fetch(`${baseUrl}/api/products/${createdProduct.id}`, {
    method: "DELETE",
  });

  assert.equal(response.status, 204);
  assert.equal(await response.text(), "");

  const getResponse = await fetch(
    `${baseUrl}/api/products/${createdProduct.id}`,
  );

  assert.equal(getResponse.status, 404);

  assert.deepEqual(await getResponse.json(), {
    message: "Product not found",
  });

  assert.equal(await storage.findById(createdProduct.id), null);
});

test("GET should return 404 for a nonexistent product", async (t) => {
  const { baseUrl } = await setup(t);

  const response = await fetch(`${baseUrl}/api/products/unknown-id`);

  assert.equal(response.status, 404);

  assert.deepEqual(await response.json(), {
    message: "Product not found",
  });
});

test("PATCH should return 404 for a nonexistent product", async (t) => {
  const { baseUrl } = await setup(t);

  const response = await fetch(`${baseUrl}/api/products/unknown-id`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      price: 1000,
    }),
  });

  assert.equal(response.status, 404);

  assert.deepEqual(await response.json(), {
    message: "Product not found",
  });
});

test("DELETE should return 404 for a nonexistent product", async (t) => {
  const { baseUrl } = await setup(t);

  const response = await fetch(`${baseUrl}/api/products/unknown-id`, {
    method: "DELETE",
  });

  assert.equal(response.status, 404);

  assert.deepEqual(await response.json(), {
    message: "Product not found",
  });
});

test("POST should reject a negative product price", async (t) => {
  const { baseUrl, storage } = await setup(t);

  const response = await fetch(`${baseUrl}/api/products`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      ...sampleProduct,
      price: -5000,
    }),
  });

  assert.equal(response.status, 400);

  assert.deepEqual(await response.json(), {
    message: "Price must be a positive number",
  });

  assert.deepEqual(await storage.findAll(), []);
});

test("POST should reject missing required fields", async (t) => {
  const { baseUrl, storage } = await setup(t);

  const response = await fetch(`${baseUrl}/api/products`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      price: 2500000,
    }),
  });

  assert.equal(response.status, 400);

  assert.deepEqual(await response.json(), {
    message: "name must be a non-empty string",
  });

  assert.deepEqual(await storage.findAll(), []);
});

test("POST should reject system-managed fields", async (t) => {
  const { baseUrl, storage } = await setup(t);

  const response = await fetch(`${baseUrl}/api/products`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      ...sampleProduct,
      id: "custom-id",
    }),
  });

  assert.equal(response.status, 400);

  assert.deepEqual(await response.json(), {
    message: "Invalid field: id",
  });

  assert.deepEqual(await storage.findAll(), []);
});

test("PATCH should reject an empty update", async (t) => {
  const { baseUrl, storage } = await setup(t);

  const product = await createTestProduct(baseUrl);

  const response = await fetch(`${baseUrl}/api/products/${product.id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({}),
  });

  assert.equal(response.status, 400);

  assert.deepEqual(await response.json(), {
    message: "At least one product field is required",
  });

  assert.deepEqual(await storage.findById(product.id), product);
});

test("PATCH should reject unauthorized fields", async (t) => {
  const { baseUrl, storage } = await setup(t);

  const product = await createTestProduct(baseUrl);

  const response = await fetch(`${baseUrl}/api/products/${product.id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      id: "modified-id",
    }),
  });

  assert.equal(response.status, 400);

  assert.deepEqual(await response.json(), {
    message: "Invalid field: id",
  });

  assert.deepEqual(await storage.findById(product.id), product);
});

test("POST should reject malformed JSON", async (t) => {
  const { baseUrl, storage } = await setup(t);

  const response = await fetch(`${baseUrl}/api/products`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: '{"name":}',
  });

  assert.equal(response.status, 400);

  assert.deepEqual(await response.json(), {
    message: "Invalid JSON request body",
  });

  assert.deepEqual(await storage.findAll(), []);
});

test("POST should reject oversized request bodies", async (t) => {
  const { baseUrl, storage } = await setup(t);

  const response = await fetch(`${baseUrl}/api/products`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      ...sampleProduct,
      description: "a".repeat(1024 * 1024),
    }),
  });

  assert.equal(response.status, 413);

  assert.deepEqual(await response.json(), {
    message: "Request body too large",
  });

  assert.deepEqual(await storage.findAll(), []);
});

test("should return 404 for an unregistered route", async (t) => {
  const { baseUrl } = await setup(t);

  const response = await fetch(`${baseUrl}/api/employees`);

  assert.equal(response.status, 404);

  assert.deepEqual(await response.json(), {
    message: "Route not found",
  });
});

test("should return 500 when an unexpected storage error occurs", async (t) => {
  const failingStorage = {
    ...createMemoryStorage(),

    async findAll() {
      throw new Error("Simulated internal storage failure");
    },
  };

  const { baseUrl } = await setup(t, failingStorage);

  const response = await fetch(`${baseUrl}/api/products`);

  const body = await response.json();

  assert.equal(response.status, 500);

  assert.deepEqual(body, {
    message: "Internal server error",
  });
});
