// GET /api/users/123
router.get("/:id", async (req, res) => {
  const { id } = req.params;
  // ...
});

// GET /api/users/123/posts/456
router.get("/:userId/posts/:postId", async (req, res) => {
  const { userId, postId } = req.params;
  // ...
});
