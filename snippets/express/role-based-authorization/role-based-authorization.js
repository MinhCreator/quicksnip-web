// middleware/authorize.js
const { AppError } = require("./errorHandler");

const authorize = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user) {
      throw new AppError("Not authenticated", 401);
    }
    if (!allowedRoles.includes(req.user.role)) {
      throw new AppError("Insufficient permissions", 403);
    }
    next();
  };
};

// Usage:
// router.delete('/:id', authenticate, authorize('admin', 'moderator'), controller.remove);
