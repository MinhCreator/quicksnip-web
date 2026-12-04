function mapObject<T, R>(
  obj: { [K in keyof T]: T[K] },
  fn: <K extends keyof T>(value: T[K], key: K) => R,
): { [K in keyof T]: R } {
  const result = {} as { [K in keyof T]: R };
  for (const key in obj) {
    result[key] = fn(obj[key], key);
  }
  return result;
}

const doubled = mapObject({ a: 1, b: 2 }, (v) => v * 2);
// { a: number, b: number }
