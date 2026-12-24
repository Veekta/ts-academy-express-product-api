# Express Product API — TS Academy Assignment

**Academy:** TS Academy  
**Programme:** Backend Engineering  
**Week:** 5  
**Assignment:** Product CRUD API using Express.js  
**Status:** Completed — 45/45 automated tests passed

## 1. Project Overview

The Express Product API is a RESTful API built with Node.js and Express.js for managing product records using in-memory storage.

This project was developed as part of the Week 5 Backend Engineering assignment at TS Academy.

The implementation was adapted from a previously developed Task Management API that used the native Node.js HTTP module and JSON file storage.

Beyond the basic CRUD requirements, I incorporated layered architecture, dependency injection, input validation, centralized error handling, defensive copying and automated testing to strengthen my practical understanding of backend engineering.

## 2. Assignment Requirements

The original TS Academy assignment requires the development of a Product CRUD API using Express.js.

| Requirement           | Status    |
| --------------------- | --------- |
| Create a product      | Completed |
| Get a product by ID   | Completed |
| Get all products      | Completed |
| Update a product      | Completed |
| Delete a product      | Completed |
| Use in-memory storage | Completed |

### Additional Implementations

To extend my learning beyond the basic assignment requirements, I implemented:

- Layered application architecture.
- Separation of concerns.
- Factory functions and manual dependency injection.
- Independent development and test storage instances.
- UUID generation and automated timestamps.
- Input validation and field allowlisting.
- Centralized error-handling middleware.
- Encapsulation and defensive copying.
- Unit, component and HTTP integration testing.
- Test-driven development and regression testing.
- Test doubles and fault injection.

## 3. Technologies Used

| Technology              | Responsibility                                         |
| ----------------------- | ------------------------------------------------------ |
| Node.js                 | JavaScript runtime environment                         |
| Express.js              | HTTP routing, middleware and request-response handling |
| JavaScript (ES Modules) | Application programming language and module system     |
| JavaScript Map          | In-memory data storage                                 |
| node:crypto             | UUID generation                                        |
| node:test               | Built-in automated test runner                         |
| node:assert/strict      | Verification of expected test results                  |
| node:events             | Server readiness event handling                        |
| Native Fetch API        | HTTP requests during integration testing               |
| structuredClone()       | Defensive copying of stored records                    |

## 4. Features

- Create, retrieve, update and delete products.
- Generate unique product identifiers using UUIDs.
- Automatically manage creation and modification timestamps.
- Validate incoming product data.
- Protect system-managed properties.
- Support partial product updates.
- Handle errors through centralized middleware.
- Maintain independent development and test storage instances.
- Protect stored records against unintended external mutations.
- Enforce a 1 MB JSON request body limit.
- Perform automated storage, service and HTTP integration testing.

## 5. Project Structure

```text
express-product-api/
├── src/
│   ├── controllers/
│   │   └── product.controller.js
│   ├── middleware/
│   │   ├── error.middleware.js
│   │   └── product-validation.middleware.js
│   ├── routes/
│   │   └── product.routes.js
│   ├── services/
│   │   └── product.service.js
│   ├── storage/
│   │   └── memory.storage.js
│   ├── utils/
│   │   └── http-error.js
│   ├── app.js
│   └── server.js
├── tests/
│   ├── integration/
│   │   └── product.routes.test.js
│   └── unit/
│       ├── memory.storage.test.js
│       └── product.service.test.js
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

### Component Responsibilities

| Component             | Responsibility                                                           |
| --------------------- | ------------------------------------------------------------------------ |
| server.js             | Creates and connects application dependencies and starts the HTTP server |
| app.js                | Creates and configures the Express application                           |
| Routes                | Map HTTP methods and URL paths to controller functions                   |
| Controllers           | Extract request data, invoke services and return HTTP responses          |
| Services              | Implement application logic and manage product properties                |
| Storage               | Perform data operations and protect internal application state           |
| Validation middleware | Validate incoming product data before it reaches the controller          |
| Error middleware      | Convert application errors into consistent HTTP responses                |
| HttpError             | Define a custom error containing a message and HTTP status code          |
| Tests                 | Verify application behaviour and prevent regressions                     |

## 6. Application Architecture

The application follows a layered architecture in which each component has a clearly defined responsibility.

```mermaid
flowchart TD
    A[Client] --> B[Express JSON Middleware]
    B --> C[Product Router]
    C -->|POST or PATCH| D[Validation Middleware]
    C -->|GET or DELETE| E[Product Controller]
    D --> E
    E --> F[Product Service]
    F --> G[Memory Storage]
    G --> H[JavaScript Map]

    B -. Parsing Error .-> I[Error Middleware]
    D -. Validation Error .-> I
    E -. Application Error .-> I
    F -. Internal Error .-> I
    G -. Storage Error .-> I

    I --> J[HTTP Error Response]
    E --> K[HTTP Success Response]
```

### Request Lifecycle

1. The client sends an HTTP request.
2. Express JSON middleware parses the request body where applicable.
3. The router identifies the matching HTTP method and endpoint.
4. Validation middleware validates product creation and update requests.
5. The controller extracts request information and invokes the service.
6. The service applies application logic and communicates with storage.
7. The storage layer performs the requested data operation.
8. The result returns to the controller through the service.
9. The controller sends an appropriate HTTP response.

If an error occurs, Express forwards it to the centralized error-handling middleware.

### Application Initialization

Application initialization occurs when the server starts, while the request lifecycle occurs whenever a client sends a request.

The application's dependencies are created once during startup and reused across subsequent requests.

```mermaid
flowchart TD
    A[server.js - Composition Root] --> B[Memory Storage]
    B --> C[Product Service]
    C --> D[Product Controller]
    D --> E[Express Application]
    E --> F[Product Router]
    F --> G[HTTP Server]
```

## 7. Product Data Model

A product record contains the following properties:

```json
{
  "id": "70a5a00b-fcc3-4d15-9546-836e22d842c8",
  "name": "MacBook Pro",
  "description": "Apple laptop",
  "price": 2500000,
  "category": "Electronics",
  "createdAt": "2026-12-23T16:52:58.895Z",
  "updatedAt": "2026-12-23T16:52:58.895Z"
}
```

| Property    | Type   | Responsibility                             |
| ----------- | ------ | ------------------------------------------ |
| id          | String | Unique system-generated product identifier |
| name        | String | Product name                               |
| description | String | Product description                        |
| price       | Number | Product price                              |
| category    | String | Product classification                     |
| createdAt   | String | Product creation timestamp                 |
| updatedAt   | String | Product modification timestamp             |

The client supplies the name, description, price and category.

The application generates and manages the ID, creation timestamp and modification timestamp to protect data integrity.

## 8. API Endpoints

### Base URL

```text
http://localhost:3000
```

| Method | Endpoint          | Description                    | Success Status |
| ------ | ----------------- | ------------------------------ | -------------- |
| GET    | /health           | Check application availability | 200            |
| GET    | /api/products     | Retrieve all products          | 200            |
| POST   | /api/products     | Create a product               | 201            |
| GET    | /api/products/:id | Retrieve a specific product    | 200            |
| PATCH  | /api/products/:id | Update a product               | 200            |
| DELETE | /api/products/:id | Delete a product               | 204            |

### Health Check

```bash
curl -i http://localhost:3000/health
```

Response:

```json
{
  "status": "ok"
}
```

### Create a Product

```bash
curl -i -X POST http://localhost:3000/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "MacBook Pro",
    "description": "Apple laptop",
    "price": 2500000,
    "category": "Electronics"
  }'
```

Expected status: `201 Created`.

### Retrieve All Products

```bash
curl -i http://localhost:3000/api/products
```

Expected status: `200 OK`.

### Retrieve a Product by ID

```bash
curl -i http://localhost:3000/api/products/PRODUCT_ID
```

Expected status: `200 OK`.

### Update a Product

```bash
curl -i -X PATCH http://localhost:3000/api/products/PRODUCT_ID \
  -H "Content-Type: application/json" \
  -d '{"price": 2700000}'
```

Expected status: `200 OK`.

Only the supplied product fields are updated. The product ID and creation timestamp remain unchanged.

### Delete a Product

```bash
curl -i -X DELETE http://localhost:3000/api/products/PRODUCT_ID
```

Expected status: `204 No Content`.

Replace `PRODUCT_ID` with the actual ID returned during product creation.

## 9. Engineering Concepts Applied

### 9.1 Node.js and Express.js

Node.js is a JavaScript runtime that allows JavaScript to execute outside the browser.

Express.js is a web application framework built on top of Node.js that simplifies HTTP application development.

The original Task API used the native Node.js HTTP module. This assignment replaces the manually implemented HTTP responsibilities with Express abstractions.

| Responsibility  | Native Node.js        | Express.js       |
| --------------- | --------------------- | ---------------- |
| HTTP server     | http.createServer()   | app.listen()     |
| Routing         | Manual route matching | express.Router() |
| Request parsing | Custom body parser    | express.json()   |
| URL parameters  | Manual extraction     | req.params       |
| Response status | res.statusCode        | res.status()     |
| JSON response   | JSON.stringify()      | res.json()       |
| Error handling  | Manual handling       | Error middleware |

Express does not replace Node.js. It simplifies the HTTP-related responsibilities provided by Node.js.

### 9.2 Separation of Concerns

Separation of concerns is the practice of dividing an application into components with distinct responsibilities.

In this project:

- Controllers handle HTTP communication.
- Services handle application logic.
- Storage manages data.
- Routes direct requests to controllers.
- Middleware handles cross-cutting HTTP responsibilities.

This prevents unrelated responsibilities from being combined in a single component and improves maintainability, readability and testability.

### 9.3 Layered Architecture

Layered architecture organizes an application into separate layers with clearly defined responsibilities.

The application follows this dependency structure:

```text
Router
  ↓
Controller
  ↓
Service
  ↓
Storage
```

The controller does not communicate directly with storage.

This ensures that application logic remains centralized within the service layer rather than being scattered across HTTP handlers.

### 9.4 Factory Functions and Instances

A factory function is a function that creates and returns an object.

An instance is an individual object created from a class or factory function.

```javascript
const developmentStorage = createMemoryStorage();
const testStorage = createMemoryStorage();
```

Both storage instances are created using the same factory function, but each maintains its own independent Map.

The factory function defines how the object is created, while the instance is the actual object produced.

Factory functions are used throughout the project to create storage, service, controller, router and application instances.

### 9.5 Dependency Injection

Dependency injection is a design technique in which a component receives its dependencies externally instead of creating them internally.

```javascript
const storage = createMemoryStorage();
const service = createProductService(storage);
const controller = createProductController(service);
```

The service receives its storage dependency, while the controller receives its service dependency.

Neither component is responsible for deciding which environment it operates in.

Dependency injection provides:

- Loose coupling.
- Independent test environments.
- Dependency substitution.
- Improved maintainability.
- Improved testability.

The project implements manual dependency injection without requiring a dependency injection framework or container.

### 9.6 Composition Root

A composition root is the central location where application dependencies are created and connected.

The `server.js` file serves this responsibility.

```javascript
const productStorage = createMemoryStorage();

const productService = createProductService(productStorage);

const productController = createProductController(productService);

const app = createApp(productController);
```

Centralizing dependency creation makes application configuration easier to understand and maintain.

### 9.7 Dependency Lifetime

Dependency lifetime describes how long an instance exists and when it is reused.

Common dependency lifetimes include:

| Lifetime       | Description                                                |
| -------------- | ---------------------------------------------------------- |
| Singleton      | One instance shared within an application                  |
| Request-scoped | A new instance created for each request                    |
| Transient      | A new instance created whenever the dependency is resolved |

The storage, service and controller instances in this application are created once during startup and shared across incoming requests.

Creating a new storage instance for every request would create independent Maps, preventing subsequent requests from accessing previously created products.

Each HTTP request still receives its own request and response objects.

### 9.8 Loose Coupling and Abstraction

Loose coupling reduces unnecessary dependencies between application components.

The Product Service communicates with storage through a consistent set of operations:

```javascript
findAll();
findById(id);
create(record);
update(id, updates);
remove(id);
```

The service does not need to understand how these operations are implemented internally.

This abstraction allows in-memory storage to potentially be replaced with JSON file storage or a database implementation that satisfies the same contract.

### 9.9 In-Memory Storage

In-memory storage maintains application data in memory rather than persisting it to disk.

The project uses a JavaScript Map to store product records, with product IDs serving as keys.

```javascript
const records = new Map();

records.set(record.id, record);
```

Unlike JSON file storage, this implementation does not require filesystem read and write operations.

| JSON File Storage             | In-Memory Storage                        |
| ----------------------------- | ---------------------------------------- |
| Stores data on disk           | Stores data in application memory        |
| Uses filesystem operations    | Uses JavaScript data structures          |
| Data survives normal restarts | Data is lost when the process terminates |
| Requires file persistence     | Does not require file persistence        |

In-memory storage was selected because it is an explicit requirement of the assignment.

### 9.10 Asynchronous Programming

Although in-memory storage operations are synchronous internally, the storage methods retain asynchronous function signatures.

```javascript
async function findById(id) {
  const record = records.get(id);

  return record ? structuredClone(record) : null;
}
```

An async function always returns a Promise, even when it does not contain an await expression.

Maintaining this asynchronous interface makes the service compatible with alternative storage implementations that perform asynchronous operations, such as filesystem or database access.

Declaring a function as async does not automatically move its synchronous operations to another thread.

### 9.11 Routing and Callback Functions

Express Router maps HTTP methods and URL paths to handler functions.

```javascript
router.get("/:id", productController.getProductById);
```

The controller method is passed as a function reference rather than being executed immediately.

Express invokes the function when a matching HTTP request arrives.

This demonstrates callback functions and JavaScript's ability to treat functions as values.

### 9.12 Router Mounting

Router mounting allows a collection of routes to be registered under a common base path.

```javascript
app.use("/api/products", productRouter);
```

A route defined as:

```javascript
router.get("/:id", productController.getProductById);
```

Becomes accessible through:

```text
GET /api/products/:id
```

This allows related routes to be organized into independent modules.

### 9.13 Middleware and Request Lifecycle

Middleware is a function that participates in the HTTP request-response lifecycle.

```javascript
function middleware(req, res, next) {
  next();
}
```

Middleware can inspect requests, validate data, send responses or transfer control to another handler.

The application uses Express JSON middleware to parse incoming request bodies.

```javascript
app.use(express.json({ limit: "1mb" }));
```

It also uses custom middleware to validate product data.

```javascript
router.post("/", validateCreateProduct, productController.createProduct);
```

Calling `next()` continues normal request processing, while calling `next(error)` transfers control to the error-handling flow.

If middleware neither calls next nor sends a response, the request may remain hanging.

Middleware execution order is important because Express processes registered handlers in sequence.

### 9.14 HTTP Request Properties

Express provides several properties for accessing incoming request information.

| Property    | Responsibility                                     |
| ----------- | -------------------------------------------------- |
| req.body    | Contains parsed data submitted in the request body |
| req.params  | Contains dynamic URL path parameters               |
| req.query   | Contains query string parameters                   |
| req.headers | Contains HTTP request metadata                     |

The Product API uses `req.body` to receive product data and `req.params.id` to identify existing products.

### 9.15 Input Validation

Input validation ensures that client-provided data satisfies application requirements before it is processed.

The application enforces the following rules:

- Name, description and category must be non-empty strings.
- Price must be a finite positive number.
- Product creation requires all four client-managed fields.
- Product updates require at least one permitted field.
- Unknown and system-managed fields are rejected.
- Request bodies must be objects.

Invalid product requests are rejected before reaching the controller, service or storage layer.

These validation rules were additional design decisions made for the project.

### 9.16 Field Allowlisting and Mass Assignment

Mass assignment vulnerabilities can occur when client-provided properties are assigned to application records without adequately controlling which properties can be modified.

An unrestricted object spread could allow a client to overwrite a system-generated ID.

```javascript
const product = {
  id: randomUUID(),
  ...productData,
};
```

To prevent this, the application explicitly selects permitted fields.

```javascript
const product = {
  id: randomUUID(),
  name: productData.name,
  description: productData.description,
  price: productData.price,
  category: productData.category,
  createdAt: now,
  updatedAt: now,
};
```

This technique is known as field allowlisting.

It protects system-managed properties and prevents unexpected fields from being stored.

The HTTP validation middleware rejects unauthorized fields, while the service independently selects the permitted fields.

### 9.17 Centralized Error Handling

Centralized error handling provides a consistent mechanism for processing application errors.

The application defines a custom error class:

```javascript
export class HttpError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
  }
}
```

This demonstrates class inheritance because HttpError extends JavaScript's built-in Error class.

Errors can be raised from controllers and validation middleware:

```javascript
throw new HttpError("Product not found", 404);
```

The centralized error middleware receives four arguments:

```javascript
function errorMiddleware(err, req, res, next) {
  // Process the error and return a response.
}
```

The error middleware uses the instanceof operator to identify custom HttpError instances.

```javascript
if (err instanceof HttpError) {
  return res.status(err.statusCode).json({
    message: err.message,
  });
}
```

Unexpected internal errors are logged on the server, while clients receive a generic error message.

The error middleware is registered after the application routes because Express searches forward through its middleware stack when handling errors.

Express 5 also forwards rejected promises from asynchronous route handlers to its error-handling mechanism.

### 9.18 Encapsulation and Defensive Copying

Encapsulation involves protecting a component's internal state and controlling how it can be accessed or modified.

JavaScript objects are reference types. Storing an object directly in a Map can allow external modifications to affect the stored record.

The application addresses this problem through defensive copying using structuredClone().

```javascript
async function create(record) {
  const storedRecord = structuredClone(record);

  records.set(storedRecord.id, storedRecord);

  return structuredClone(storedRecord);
}
```

The first copy protects storage from modifications to the original input object.

The second copy protects storage from modifications to the returned object.

This prevents callers from unintentionally modifying ordinary stored product records through external object references.

### 9.19 Shallow Copying and Deep Copying

A shallow copy creates a new outer object but may retain references to nested objects.

```javascript
const copy = { ...original };
```

A deep copy creates independent copies of supported nested values.

```javascript
const copy = structuredClone(original);
```

For example:

```javascript
const original = {
  name: "MacBook Pro",
  specifications: {
    ram: 16,
  },
};

const copy = structuredClone(original);

copy.specifications.ram = 32;

console.log(original.specifications.ram);
// 16
```

Deep copying was selected because the storage implementation is generic and may handle nested records in the future.

This provides stronger state protection for ordinary product data at the cost of additional processing and memory usage.

The structuredClone() function does not support every JavaScript value, including functions.

### 9.20 DRY Principle

DRY stands for Don't Repeat Yourself.

The project applies this principle through:

- Reusable factory functions.
- Shared validation logic.
- Centralized error handling.
- Reusable test setup functions.
- Reusable HTTP test helpers.

For example, the integration test setup helper creates independent application dependencies and starts a temporary HTTP server.

This avoids repeating the same initialization logic in every test.

### 9.21 Data Integrity

Data integrity refers to maintaining the accuracy and consistency of application data.

The project protects data integrity through:

- System-generated product identifiers.
- Server-managed timestamps.
- Input validation.
- Field allowlisting.
- Defensive copying.
- Verification of application state after rejected requests.

These practices help prevent unauthorized or unintended modifications to product records.

### 9.22 Framework Independence

The Product Service and memory storage do not depend on Express.

This allows the application logic to be reused outside the HTTP layer, such as in command-line applications or background workers.

The service returns application results, while the controller translates those results into HTTP responses.

For example, a service operation returns null when a product does not exist, and the controller converts that result into a 404 response.

## 10. HTTP Status Codes and Error Handling

| Status Code               | Meaning                                              |
| ------------------------- | ---------------------------------------------------- |
| 200 OK                    | Request completed successfully                       |
| 201 Created               | Product created successfully                         |
| 204 No Content            | Product deleted successfully without a response body |
| 400 Bad Request           | Invalid request data or malformed JSON               |
| 404 Not Found             | Product or route not found                           |
| 413 Content Too Large     | Request body exceeds the configured size limit       |
| 500 Internal Server Error | Unexpected internal application error                |

### Validation Error

```json
{
  "message": "Price must be a positive number"
}
```

### Product Not Found

```json
{
  "message": "Product not found"
}
```

### Unregistered Route

```json
{
  "message": "Route not found"
}
```

### Malformed JSON

```json
{
  "message": "Invalid JSON request body"
}
```

### Oversized Request

```json
{
  "message": "Request body too large"
}
```

### Unexpected Internal Error

```json
{
  "message": "Internal server error"
}
```

Additional safeguards include a 1 MB JSON request body limit and disabling the X-Powered-By response header to reduce unnecessary framework disclosure.

These are basic hardening measures rather than a complete application security solution.

## 11. Testing Strategy

The application uses Node.js's built-in test runner and strict assertion module.

No additional testing framework was required.

### Final Test Results

| Test Category    |  Total | Passed | Failed |
| ---------------- | -----: | -----: | -----: |
| Memory Storage   |     17 |     17 |      0 |
| Product Service  |     10 |     10 |      0 |
| HTTP Integration |     18 |     18 |      0 |
| **Total**        | **45** | **45** |  **0** |

Final regression test output:

```text
tests 45
suites 0
pass 45
fail 0
cancelled 0
skipped 0
todo 0
duration_ms 216.329166
```

All 45 automated tests passed successfully following the removal of the legacy Task API files.

### 11.1 Unit and Component Testing

Storage tests verify:

- CRUD operations.
- Nonexistent records.
- Independent storage instances.
- Defensive copying.
- Protection against external mutations.
- Protection of nested objects.

Service tests verify:

- Product creation.
- Product retrieval.
- Product updates and deletion.
- UUID and timestamp generation behaviour.
- Protection of system-managed fields.

The service tests use the real in-memory storage, making them lightweight component tests as well.

### 11.2 HTTP Integration Testing

Integration tests verify how the application's components work together through actual HTTP requests.

They cover:

- Health endpoint.
- Successful CRUD operations.
- Nonexistent products.
- Invalid product prices.
- Missing required fields.
- Unauthorized fields.
- Empty update requests.
- Malformed JSON.
- Oversized requests.
- Unregistered routes.
- Unexpected internal storage failures.

### 11.3 Test Isolation

Test isolation ensures that tests execute independently without sharing unintended application state.

Every test setup creates independent application dependencies.

```javascript
const storage = createMemoryStorage();
const service = createProductService(storage);
```

This prevents one test from modifying another test's stored data or affecting development data.

### 11.4 Arrange, Act, Assert

Tests follow the Arrange, Act, Assert pattern.

- Arrange: Prepare dependencies and test data.
- Act: Execute the operation being tested.
- Assert: Verify the expected result.

```javascript
const storage = createMemoryStorage();

const product = await storage.create({
  id: "product-1",
  name: "MacBook Pro",
});

assert.equal(product.name, "MacBook Pro");
```

This pattern provides a consistent and understandable structure for automated tests.

### 11.5 Dynamic Port Allocation

Integration tests start temporary HTTP servers using port 0.

```javascript
const server = app.listen(0, "127.0.0.1");
```

The operating system assigns an available port, preventing conflicts with the development server.

This also allows multiple test servers to operate without competing for a fixed port.

### 11.6 Event-Driven Programming and Server Readiness

The Node.js HTTP server emits events during its lifecycle.

The integration tests wait for the listening event before sending HTTP requests.

```javascript
await once(server, "listening");
```

This ensures that the server is ready to accept incoming connections.

### 11.7 Test Setup and Teardown

Test setup prepares the application and dependencies required by a test.

Test teardown releases resources after the test completes.

The integration tests register a cleanup operation using t.after() to close temporary HTTP servers.

This prevents open server connections from unnecessarily keeping the Node.js process running.

### 11.8 Test-Driven Development

Test-Driven Development is an engineering practice in which tests guide implementation.

The common TDD cycle consists of:

1. Red: Write a failing test that demonstrates the required behaviour.
2. Green: Implement the correction required to pass the test.
3. Refactor: Improve the implementation while preserving passing tests.

TDD was applied when addressing shared object references in memory storage.

Four tests were initially written to demonstrate unintended external mutations.

Initial storage test results:

```text
Total: 13
Passed: 9
Failed: 4
```

After implementing defensive copying:

```text
Total: 13
Passed: 13
Failed: 0
```

Additional tests were then introduced to verify returned objects and nested data.

This brought the final storage test count to 17 passing tests.

### 11.9 Test Doubles and Fault Injection

A test double is a replacement dependency used during testing.

Fault injection involves deliberately introducing a failure to verify how the application responds.

The integration tests inject a storage implementation that throws an unexpected error.

```javascript
const failingStorage = {
  ...createMemoryStorage(),

  async findAll() {
    throw new Error("Simulated internal storage failure");
  },
};
```

This verifies that the application returns a sanitized 500 Internal Server Error response without modifying the normal storage implementation.

The simulated error stack trace appearing in the test terminal is intentional. It is produced by the centralized error middleware's server-side logging.

The corresponding test passes successfully.

### 11.10 Side Effects and State Verification

A side effect is an observable change beyond returning a value from a function.

Examples include modifying storage, writing to a database or sending an email.

The validation tests verify both the HTTP error response and the state of storage.

```javascript
assert.equal(response.status, 400);

assert.deepEqual(await storage.findAll(), []);
```

Receiving a 400 response alone does not prove that application state was protected.

Checking storage confirms that the rejected request did not accidentally create a product.

Update validation tests similarly verify that existing product records remain unchanged.

### 11.11 Regression Testing

Regression testing verifies that new changes do not break previously working functionality.

The complete test suite was repeatedly executed throughout development, particularly after introducing:

- Input validation.
- Centralized error handling.
- Defensive copying.
- Fault injection.
- Legacy code cleanup.

The final regression suite contains 45 passing Product API tests.

## 12. Engineering Lessons and Improvements

During development, several issues were identified and addressed.

| Issue                                                           | Correction                                   | Lesson                                                  |
| --------------------------------------------------------------- | -------------------------------------------- | ------------------------------------------------------- |
| Unrestricted object spreading could overwrite generated IDs     | Explicit field allowlisting                  | Protect system-managed properties                       |
| Stored objects could be modified through external references    | Defensive copying using structuredClone()    | Protect internal application state                      |
| An incomplete UUID was used during manual deletion verification | Automated tests reuse the exact generated ID | Correct test inputs are essential                       |
| Repeated error responses across controllers                     | Centralized error-handling middleware        | Maintain consistent error responses                     |
| Invalid product data could reach storage                        | Request validation middleware                | Validate before modifying application state             |
| Internal failure behaviour was initially untested               | Dependency substitution and fault injection  | Test failure scenarios as well as successful operations |
| Legacy Task API files remained during restructuring             | Incremental replacement and removal          | Verify dependencies before deleting code                |

### Incremental Refactoring

Rather than building an entirely new project from scratch, the existing Task API was duplicated and progressively restructured.

The original architectural principles were preserved while the HTTP framework, application domain and storage implementation were replaced.

The legacy implementation was removed only after the new Product API components had been implemented and tested.

This approach reduced unnecessary disruption and provided a practical understanding of incremental refactoring.

## 13. Installation and Usage

### Prerequisites

- Node.js 24 recommended.
- npm.
- Git.

### Install Dependencies

```bash
npm install
```

### Start the Application

```bash
npm start
```

### Start in Development Mode

```bash
npm run dev
```

The application runs on:

```text
http://localhost:3000
```

### Run All Tests

```bash
npm test
```

### Run Storage Tests

```bash
node --test tests/unit/memory.storage.test.js
```

### Run Product Service Tests

```bash
node --test tests/unit/product.service.test.js
```

### Run HTTP Integration Tests

```bash
node --test tests/integration/product.routes.test.js
```

The integration tests create and manage their own temporary HTTP servers. The development server does not need to be running.

## 14. Limitations

This project is intentionally designed as an educational Product API rather than a production-ready product management system.

- Data is stored in memory and is lost when the application restarts.
- Storage is not shared across multiple server processes.
- Authentication and authorization are not implemented.
- Persistent database storage is not implemented.
- Pagination, filtering and advanced product management features are outside the assignment scope.
- Input validation is primarily enforced at the HTTP boundary.
- Defensive copying introduces additional memory and processing overhead.
- The storage layer assumes callers respect its record identity contract.

These limitations are intentional for the scope of the assignment or represent considerations for future production use.

## 15. Conclusion

This project was completed as part of the TS Academy Week 5 Backend Engineering assignment.

It demonstrates how a basic Product CRUD API can be implemented using fundamental backend engineering principles without introducing unnecessary architectural complexity.

The project provided practical experience with Express.js, dependency injection, layered architecture, asynchronous programming, middleware, error handling, data integrity, defensive copying and automated testing.

The primary objective was not simply to build a functioning Product API, but to understand the responsibilities of its components, the relationships between them and the engineering decisions that contribute to maintainable and reliable backend applications.

All original assignment requirements were successfully implemented and verified through manual HTTP testing and 45 passing automated tests.

---

**Developed by Victor Sunday**

**TS Academy — Backend Engineering Programme**

**Week 5 Assignment — December 2026**
