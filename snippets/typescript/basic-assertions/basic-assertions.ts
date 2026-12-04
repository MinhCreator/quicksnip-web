function assertDefined<T>(
  value: T | null | undefined,
  name?: string,
): asserts value is T {
  if (value === null || value === undefined) {
    throw new Error(`${name ?? "Value"} is null or undefined`);
  }
}

function assert(condition: unknown, message?: string): asserts condition {
  if (!condition) throw new Error(message ?? "Assertion failed");
}
