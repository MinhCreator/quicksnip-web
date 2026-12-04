function tuples<T extends readonly string[]>(...args: T): T {
  return args;
}

const result = tuples("a", "b", "c");
// type: readonly ["a", "b", "c"]
