function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

const person: Person = { name: "Alice", age: 30, email: "a@b.com" };
getProperty(person, "name"); // string
getProperty(person, "age"); // number
// getProperty(person, 'invalid'); // Error
