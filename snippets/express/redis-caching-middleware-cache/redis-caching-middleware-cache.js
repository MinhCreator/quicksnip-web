// middleware/cache.js
const redis = require("redis");

const client = redis.createClient({ url: process.env.REDIS_URL });

client.on("error", (err) => console.error("Redis error:", err));

const cache = (duration = 60) => {
  return async (req, res, next) => {
    const key = `cache:${req.originalUrl || req.url}`;

    try {
      const cached = await client.get(key);
      if (cached) {
        return res.json(JSON.parse(cached));
      }

      // Override res.json to cache the response
      const originalJson = res.json.bind(res);
      res.json = (body) => {
        client.setEx(key, duration, JSON.stringify(body)).catch(() => {});
        return originalJson(body);
      };

      next();
    } catch {
      // Cache miss — proceed without caching
      next();
    }
  };
};

module.exports = { cache, client };

// Usage:
// router.get('/products', cache(300), controller.getAll);
