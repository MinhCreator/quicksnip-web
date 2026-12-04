const tryCatch =
  (fn, fallback) =>
  async (...args) => {
    try {
      return await fn(...args);
    } catch (error) {
      return typeof fallback === "function" ? fallback(error) : fallback;
    }
  };

const safeFetch = tryCatch(
  async (url) => {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res.json();
  },
  { data: null, error: "Request failed" },
);

const data = await safeFetch("/api/data");
