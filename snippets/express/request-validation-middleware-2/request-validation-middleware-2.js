// middleware/validateZod.js
const validate = (schema, property = "body") => {
  return (req, res, next) => {
    const result = schema.safeParse(req[property]);

    if (!result.success) {
      const messages = result.error.errors.map((e) => e.message);
      return res.status(400).json({
        error: "Validation failed",
        details: messages,
      });
    }

    req[property] = result.data;
    next();
  };
};

module.exports = { validate };
