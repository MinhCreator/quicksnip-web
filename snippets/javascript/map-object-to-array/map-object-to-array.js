const mapObject = (obj, fn) =>
  Object.fromEntries(
    Object.entries(obj).map(([key, value], index) => [
      key,
      fn(value, key, index),
    ]),
  );

mapObject({ a: 1, b: 2 }, (v) => v * 2);
// { a: 2, b: 4 }
