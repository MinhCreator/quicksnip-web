const omit = (obj, keys) =>
  Object.fromEntries(
    Object.entries(obj).filter(([key]) => !keys.includes(key)),
  );

omit({ a: 1, b: 2, c: 3 }, ["a", "c"]); // { b: 2 }
