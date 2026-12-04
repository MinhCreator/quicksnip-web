// utils/asyncHandler.js
const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

module.exports = asyncHandler;

// Usage:
// const asyncHandler = require('../utils/asyncHandler');
// router.get('/:id', asyncHandler(async (req, res) => { ... }));
