type Pair<T, U> = [T, U];
type RGB = [number, number, number];
type NamedTuple = [name: string, age: number, active: boolean];

const pair: Pair<string, number> = ["hello", 42];
const color: RGB = [255, 0, 0];

// Variadic tuples
type Head<T extends unknown[]> = T extends [infer H, ...unknown[]] ? H : never;
type Tail<T extends unknown[]> = T extends [unknown, ...infer R] ? R : never;
