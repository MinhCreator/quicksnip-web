// validators/userValidator.js
const Joi = require("joi");

const createUserSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().min(8).max(128).required(),
  name: Joi.string().trim().min(2).max(100).required(),
  role: Joi.string().valid("user", "admin").default("user"),
});

const updateUserSchema = Joi.object({
  email: Joi.string().email(),
  name: Joi.string().trim().min(2).max(100),
  role: Joi.string().valid("user", "admin"),
}).min(1); // at least one field

const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required(),
});

const paginationSchema = Joi.object({
  page: Joi.number().integer().min(1).default(1),
  limit: Joi.number().integer().min(1).max(100).default(10),
  sort: Joi.string().default("createdAt"),
});

module.exports = {
  createUserSchema,
  updateUserSchema,
  loginSchema,
  paginationSchema,
};
