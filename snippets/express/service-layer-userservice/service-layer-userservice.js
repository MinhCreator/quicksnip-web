// services/userService.js
const User = require("../models/User");
const { AppError } = require("../middleware/errorHandler");

exports.findAll = async ({ page = 1, limit = 10, sort = "createdAt" } = {}) => {
  const skip = (parseInt(page) - 1) * parseInt(limit);
  const [data, total] = await Promise.all([
    User.find().sort(sort).skip(skip).limit(parseInt(limit)),
    User.countDocuments(),
  ]);

  return {
    data,
    meta: {
      total,
      page: parseInt(page),
      limit: parseInt(limit),
      totalPages: Math.ceil(total / parseInt(limit)),
    },
  };
};

exports.findById = async (id) => {
  const user = await User.findById(id);
  if (!user) throw new AppError("User not found", 404);
  return user;
};

exports.create = async ({ email, password, name }) => {
  const existing = await User.findOne({ email });
  if (existing) throw new AppError("Email already registered", 409);

  const user = await User.create({ email, password, name });
  return { id: user.id, email: user.email, name: user.name };
};

exports.update = async (id, data) => {
  const user = await User.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true,
  });
  if (!user) throw new AppError("User not found", 404);
  return user;
};

exports.remove = async (id) => {
  const user = await User.findByIdAndDelete(id);
  if (!user) throw new AppError("User not found", 404);
};
