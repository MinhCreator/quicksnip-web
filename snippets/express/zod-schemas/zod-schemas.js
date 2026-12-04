// validators/userValidatorZod.js
const { z } = require("zod");

const createUserSchema = z.object({
  email: z.string().email("Invalid email format"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .max(128),
  name: z.string().trim().min(2).max(100),
  role: z.enum(["user", "admin"]).default("user"),
});

const updateUserSchema = z.object({
  email: z.string().email().optional(),
  name: z.string().trim().min(2).max(100).optional(),
  role: z.enum(["user", "admin"]).optional(),
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1, "Password is required"),
});

module.exports = { createUserSchema, updateUserSchema, loginSchema };
