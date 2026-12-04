type Flatten<T> = T extends Array<infer U> ? Flatten<U> : T;

type Flat = Flatten<[[[1]], [[2]], 3]>;
// 1 | 2 | 3
