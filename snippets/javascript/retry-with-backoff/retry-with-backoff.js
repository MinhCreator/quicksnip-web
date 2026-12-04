const retryWithBackoff = async (fn, maxRetries = 3, baseDelay = 500) => {
  for (let i = 0; i <= maxRetries; i++) {
    try {
      return await fn();
    } catch (error) {
      if (i === maxRetries) throw error;
      const delay = baseDelay * 2 ** i;
      await new Promise((r) => setTimeout(r, delay));
    }
  }
};
