const measure = (label, fn) => {
  console.time(label);
  const result = fn();
  console.timeEnd(label);
  return result;
};

const asyncMeasure = async (label, fn) => {
  console.time(label);
  const result = await fn();
  console.timeEnd(label);
  return result;
};

measure("sort", () => largeArray.sort());
