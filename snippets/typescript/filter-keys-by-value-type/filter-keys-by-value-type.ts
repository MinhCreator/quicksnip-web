type ExtractKeysByValue<T, V> = {
  [K in keyof T]: T[K] extends V ? K : never;
}[keyof T];

type StringKeys<T> = ExtractKeysByValue<T, string>;
type NumberKeys<T> = ExtractKeysByValue<T, number>;

interface Example {
  name: string;
  age: number;
  email: string;
  id: number;
}

type StrKeys = StringKeys<Example>; // "name" | "email"
type NumKeys = NumberKeys<Example>; // "age" | "id"
