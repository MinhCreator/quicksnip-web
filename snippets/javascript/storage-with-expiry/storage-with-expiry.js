const storageWithExpiry = {
  set(key, value, ttlMs) {
    const item = {
      value,
      expiresAt: Date.now() + ttlMs,
    };
    localStorage.setItem(key, JSON.stringify(item));
  },

  get(key, defaultValue = null) {
    const raw = localStorage.getItem(key);
    if (!raw) return defaultValue;
    try {
      const item = JSON.parse(raw);
      if (Date.now() > item.expiresAt) {
        localStorage.removeItem(key);
        return defaultValue;
      }
      return item.value;
    } catch {
      return defaultValue;
    }
  },
};

storageWithExpiry.set("token", "abc123", 3600000); // 1 hour
storageWithExpiry.get("token");
