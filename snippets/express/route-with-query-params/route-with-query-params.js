// GET /api/users?page=2&limit=20&sort=name
router.get("/", async (req, res) => {
  const { page = 1, limit = 10, sort = "createdAt" } = req.query;
  const skip = (parseInt(page) - 1) * parseInt(limit);
  // ...
});
