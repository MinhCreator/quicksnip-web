class Option<T> {
  private constructor(private readonly value?: T) {}

  static some<T>(value: T): Option<T> {
    return new Option(value);
  }

  static none<T = never>(): Option<T> {
    return new Option<T>();
  }

  static from<T>(value: T | null | undefined): Option<T> {
    return value != null ? Option.some(value) : Option.none();
  }

  get isSome(): boolean {
    return this.value !== undefined;
  }

  get isNone(): boolean {
    return this.value === undefined;
  }

  unwrap(): T {
    if (this.value === undefined) throw new Error("Called unwrap on None");
    return this.value;
  }

  unwrapOr(defaultValue: T): T {
    return this.value ?? defaultValue;
  }

  map<U>(fn: (value: T) => U): Option<U> {
    return this.value !== undefined
      ? Option.some(fn(this.value))
      : Option.none();
  }

  chain<U>(fn: (value: T) => Option<U>): Option<U> {
    return this.value !== undefined ? fn(this.value) : Option.none();
  }

  match<U>(handlers: { some: (value: T) => U; none: () => U }): U {
    return this.value !== undefined
      ? handlers.some(this.value)
      : handlers.none();
  }
}

const maybe = Option.from(getUserInput());
const doubled = maybe.map((v) => v * 2).unwrapOr(0);
