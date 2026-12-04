const filterObject = (obj, fn) =>
  Object.fromEntries(
    Object.entries(obj).filter(([key, value]) => fn(value, key)),
  );

filterObject({ a: 1, b: 2, c: 3 }, (v) => v > 1);
// { b: 2, c: 3 }
