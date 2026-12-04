type DeepPartial<T> = T extends object
  ? { [K in keyof T]?: DeepPartial<T[K]> }
  : T;

type DeepRequired<T> = T extends object
  ? { [K in keyof T]-?: DeepRequired<T[K]> }
  : T;

interface Nested {
  a: { b: { c: string; d?: number } };
  e?: string;
}
type PartialNested = DeepPartial<Nested>;
type RequiredNested = DeepRequired<Nested>;
