const mapConcurrent = async (items, fn, concurrency = 3) => {
  const results = [];
  const executing = new Set();

  for (const [index, item] of items.entries()) {
    const p = Promise.resolve().then(() => fn(item, index));
    results.push(p);
    executing.add(p);

    const clean = () => executing.delete(p);
    p.then(clean, clean);

    if (executing.size >= concurrency) {
      await Promise.race(executing);
    }
  }

  return Promise.all(results);
};

const urls = ["/api/a", "/api/b", "/api/c", "/api/d"];
const data = await mapConcurrent(urls, fetch, 2);
