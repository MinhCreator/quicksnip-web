interface Person {
  name: string;
  age: number;
  email: string;
  address?: string;
}

// Partial - all optional
const update: Partial<Person> = { age: 31 };

// Required - all required
const full: Required<Person> = {
  name: "A",
  age: 1,
  email: "a@b.com",
  address: "x",
};

// Readonly - all readonly
const frozen: Readonly<Person> = { name: "A", age: 1, email: "a@b.com" };

// Pick - subset of keys
const nameAndAge: Pick<Person, "name" | "age"> = { name: "A", age: 1 };

// Omit - remove keys
const withoutEmail: Omit<Person, "email"> = { name: "A", age: 1 };

// Record - key-value map
const roles: Record<string, string[]> = {
  admin: ["read", "write"],
  user: ["read"],
};

// Extract / Exclude (union filtering)
type Colors = "red" | "green" | "blue";
type Warm = Extract<Colors, "red" | "yellow">; // 'red'
type NotGreen = Exclude<Colors, "green">; // 'red' | 'blue'

// NonNullable - remove null/undefined
type Maybe = string | null | undefined;
type Definite = NonNullable<Maybe>; // string
