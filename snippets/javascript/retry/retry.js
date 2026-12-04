const retry = async (fn, maxAttempts, delay = 0) => {
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      return await fn();
    } catch (error) {
      if (attempt === maxAttempts) throw error;
      if (delay) await new Promise((r) => setTimeout(r, delay));
    }
  }
};

// Usage
const data = await retry(() => fetch("/api/data"), 3, 1000);
