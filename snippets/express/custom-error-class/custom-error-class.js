// middleware/errorHandler.js
class AppError extends Error {
  constructor(message, statusCode, details = null) {
    super(message);
    this.statusCode = statusCode;
    this.details = details;
    this.isOperational = true;
    Error.captureStackTrace(this, this.constructor);
  }
}

// Factory methods
AppError.badRequest = (msg) => new AppError(msg, 400);
AppError.unauthorized = (msg) => new AppError(msg || "Unauthorized", 401);
AppError.forbidden = (msg) => new AppError(msg || "Forbidden", 403);
AppError.notFound = (msg) => new AppError(msg || "Resource not found", 404);
AppError.conflict = (msg) => new AppError(msg, 409);
AppError.internal = (msg) => new AppError(msg || "Internal server error", 500);
