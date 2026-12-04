const promiseQueue = async (items, fn) => {
  const results = [];
  for (const item of items) {
    results.push(await fn(item));
  }
  return results;
};

await promiseQueue([1, 2, 3], async (n) => n * 2);
