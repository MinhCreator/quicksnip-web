// Extract return type
type MyReturnType<T> = T extends (...args: unknown[]) => infer R ? R : never;

// Extract promise value
type Unwrap<T> = T extends Promise<infer U> ? U : T;
type A = Unwrap<Promise<string>>; // string
type B = Unwrap<number>; // number

// Extract array element
type ElementType<T> = T extends (infer U)[] ? U : never;
type NumElem = ElementType<number[]>; // number

// Extract first parameter
type FirstParam<T> = T extends (first: infer F, ...rest: unknown[]) => unknown
  ? F
  : never;
