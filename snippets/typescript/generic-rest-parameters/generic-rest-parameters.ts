function tuple<T extends unknown[]>(...args: T): T {
  return args;
}

const result = tuple(1, "hello", true); // [number, string, boolean]
