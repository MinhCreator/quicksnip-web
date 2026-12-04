function merge<T extends Record<string, unknown>[]>(
  ...objects: T
): T extends [infer F, ...infer R]
  ? F & (R extends Record<string, unknown>[] ? MergeAll<R> : {})
  : {} {
  return Object.assign({}, ...objects);
}

type MergeAll<T extends Record<string, unknown>[]> = T extends [
  infer F,
  ...infer R,
]
  ? F & (R extends Record<string, unknown>[] ? MergeAll<R> : {})
  : {};

const merged = merge({ a: 1 }, { b: 2 }, { c: 3 });
// { a: number } & { b: number } & { c: number }
