router.post(
  "/",
  authenticate, // Verify JWT
  authorize("admin"), // Check role
  rateLimit({ windowMs: 15 * 60 * 1000, max: 10 }), // Rate limit
  validate(createUserSchema), // Validate body
  controller.create, // Handle request
);
