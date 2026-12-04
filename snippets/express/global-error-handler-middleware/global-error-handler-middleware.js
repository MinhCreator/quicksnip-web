// middleware/errorHandler.js (continued)
const errorHandler = (err, req, res, _next) => {
  // Default to 500
  const statusCode = err.statusCode || 500;
  const message = err.isOperational ? err.message : "Internal server error";

  // Log server errors
  if (statusCode >= 500) {
    console.error(`[${req.id}] ${err.stack || err.message}`);
  } else {
    console.warn(`[${req.id}] ${err.message}`);
  }

  res.status(statusCode).json({
    success: false,
    error: {
      code: statusCode,
      message,
      ...(err.details && { details: err.details }),
      ...(process.env.NODE_ENV === "development" && { stack: err.stack }),
    },
    ...(req.id && { requestId: req.id }),
  });
};

module.exports = { AppError, errorHandler };
