type Nullable<T> = { [K in keyof T]: T[K] | null };
type Optional<T> = { [K in keyof T]?: T[K] };
type ReadOnly<T> = { readonly [K in keyof T]: T[K] };

const nullable: Nullable<Person> = { name: null, age: 30, email: "a@b.com" };
