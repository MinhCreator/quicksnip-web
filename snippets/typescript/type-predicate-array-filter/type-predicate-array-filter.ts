function isDefined<T>(value: T | null | undefined): value is T {
  return value !== null && value !== undefined;
}

const items: (string | null)[] = ["a", null, "b", undefined, "c"];
const defined: string[] = items.filter(isDefined);
// type: string[], not (string | null)[]
