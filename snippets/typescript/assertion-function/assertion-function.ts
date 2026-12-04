function assert(condition: unknown, message?: string): asserts condition {
  if (!condition) throw new Error(message ?? "Assertion failed");
}

function assertDefined<T>(value: T | null | undefined): asserts value is T {
  if (value === null || value === undefined) {
    throw new Error("Value is null or undefined");
  }
}

function process(data: unknown) {
  assert(typeof data === "string", "Expected string");
  data.toUpperCase(); // narrowed to string
}

const maybe: string | null = getValue();
assertDefined(maybe);
maybe.toUpperCase(); // narrowed to string
