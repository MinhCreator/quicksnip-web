// utils/pagination.js
const paginate = (page = 1, limit = 10) => {
  const p = Math.max(1, parseInt(page));
  const l = Math.min(100, Math.max(1, parseInt(limit)));

  return {
    page: p,
    limit: l,
    skip: (p - 1) * l,
  };
};

const paginationMeta = (total, page, limit) => ({
  total,
  page,
  limit,
  totalPages: Math.ceil(total / limit),
  hasNext: page * limit < total,
  hasPrev: page > 1,
});

module.exports = { paginate, paginationMeta };

// Usage:
// const { page, limit, skip } = paginate(req.query.page, req.query.limit);
// const data = await Model.find().skip(skip).limit(limit);
// const total = await Model.countDocuments();
// res.json({ success: true, data, meta: paginationMeta(total, page, limit) });
