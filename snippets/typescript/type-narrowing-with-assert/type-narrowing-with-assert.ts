function assertString(value: unknown): asserts value is string {
  if (typeof value !== "string") throw new Error("Expected string");
}

function assertNumber(value: unknown): asserts value is number {
  if (typeof value !== "number") throw new Error("Expected number");
}

function process(input: unknown) {
  assertString(input);
  input.toUpperCase(); // narrowed to string
}
