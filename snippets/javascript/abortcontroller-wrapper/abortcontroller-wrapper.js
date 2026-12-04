const fetchWithAbort = (url, options = {}) => {
  const controller = new AbortController();
  const signal = controller.signal;

  const promise = fetch(url, { ...options, signal }).then((r) => r.json());

  return { promise, abort: () => controller.abort() };
};

const { promise, abort } = fetchWithAbort("/api/slow");
setTimeout(() => abort(), 2000);
await promise.catch((err) => console.log(err.name)); // 'AbortError'
