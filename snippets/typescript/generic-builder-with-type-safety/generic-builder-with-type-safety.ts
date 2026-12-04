class Builder<T extends Record<string, unknown>> {
  private data: Partial<T> = {};

  set<K extends keyof T>(key: K, value: T[K]): this {
    this.data[key] = value;
    return this;
  }

  build(): T {
    return this.data as T;
  }
}

interface User {
  id: string;
  name: string;
  email: string;
  age: number;
}

const user = new Builder<User>()
  .set("id", "1")
  .set("name", "Alice")
  .set("email", "alice@example.com")
  .set("age", 30)
  .build();
