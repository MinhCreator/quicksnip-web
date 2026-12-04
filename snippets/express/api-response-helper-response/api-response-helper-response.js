// utils/response.js
class ApiResponse {
  static success(res, data, statusCode = 200, meta = null) {
    const response = { success: true, data };
    if (meta) response.meta = meta;
    return res.status(statusCode).json(response);
  }

  static created(res, data) {
    return this.success(res, data, 201);
  }

  static noContent(res) {
    return res.status(204).end();
  }

  static error(res, message, statusCode = 500, details = null) {
    const response = {
      success: false,
      error: { code: statusCode, message },
    };
    if (details) response.error.details = details;
    return res.status(statusCode).json(response);
  }

  static badRequest(res, message = "Bad request") {
    return this.error(res, message, 400);
  }

  static notFound(res, message = "Resource not found") {
    return this.error(res, message, 404);
  }

  static unauthorized(res, message = "Unauthorized") {
    return this.error(res, message, 401);
  }

  static forbidden(res, message = "Forbidden") {
    return this.error(res, message, 403);
  }
}

module.exports = ApiResponse;

// Usage:
// ApiResponse.success(res, user);
// ApiResponse.created(res, newUser);
// ApiResponse.notFound(res, 'User not found');
