import { HttpError } from "../utils/http-error.js";

const allowedFields = ["name", "description", "price", "category"];

function validateProductBody(body, partial = false) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    throw new HttpError("Request body must be an object", 400);
  }

  const fields = Object.keys(body);

  for (const field of fields) {
    if (!allowedFields.includes(field)) {
      throw new HttpError(`Invalid field: ${field}`, 400);
    }
  }

  if (partial && fields.length === 0) {
    throw new HttpError("At least one product field is required", 400);
  }

  for (const field of allowedFields) {
    if (partial && !Object.hasOwn(body, field)) {
      continue;
    }

    const value = body[field];

    if (field === "price") {
      if (typeof value !== "number" || !Number.isFinite(value) || value <= 0) {
        throw new HttpError("Price must be a positive number", 400);
      }
    } else {
      if (typeof value !== "string" || value.trim() === "") {
        throw new HttpError(`${field} must be a non-empty string`, 400);
      }
    }
  }
}

export function validateCreateProduct(req, res, next) {
  validateProductBody(req.body);

  next();
}

export function validateUpdateProduct(req, res, next) {
  validateProductBody(req.body, true);

  next();
}
