// controllers/authController.js
const bcrypt = require("bcryptjs");
const jwtUtils = require("../utils/jwt");
const User = require("../models/User");
const { AppError } = require("../middleware/errorHandler");

exports.register = asyncHandler(async (req, res) => {
  const { email, password, name } = req.body;

  const existing = await User.findOne({ email });
  if (existing) throw AppError.conflict("Email already registered");

  const hashed = await bcrypt.hash(password, 12);
  const user = await User.create({ email, password: hashed, name });

  const accessToken = jwtUtils.generateAccessToken({
    id: user.id,
    role: user.role,
  });
  const refreshToken = jwtUtils.generateRefreshToken({ id: user.id });

  res.status(201).json({
    success: true,
    data: {
      user: { id: user.id, email: user.email, name: user.name },
      accessToken,
      refreshToken,
    },
  });
});

exports.login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email }).select("+password");
  if (!user) throw AppError.unauthorized("Invalid email or password");

  const match = await bcrypt.compare(password, user.password);
  if (!match) throw AppError.unauthorized("Invalid email or password");

  const accessToken = jwtUtils.generateAccessToken({
    id: user.id,
    role: user.role,
  });
  const refreshToken = jwtUtils.generateRefreshToken({ id: user.id });

  res.json({
    success: true,
    data: {
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
      },
      accessToken,
      refreshToken,
    },
  });
});

exports.refresh = asyncHandler(async (req, res) => {
  const { refreshToken } = req.body;
  if (!refreshToken) throw AppError.badRequest("Refresh token required");

  const decoded = jwtUtils.verifyRefreshToken(refreshToken);
  const user = await User.findById(decoded.id);
  if (!user) throw AppError.unauthorized("User not found");

  const accessToken = jwtUtils.generateAccessToken({
    id: user.id,
    role: user.role,
  });
  res.json({ success: true, data: { accessToken } });
});

exports.logout = asyncHandler(async (req, res) => {
  // In stateless JWT, logout is handled client-side by discarding the token.
  // For blacklisting, add the token to a Redis blocklist here.
  res.json({ success: true, message: "Logged out" });
});
