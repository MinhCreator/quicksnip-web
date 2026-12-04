class Result<T, E = Error> {
  private constructor(
    private readonly _value?: T,
    private readonly _error?: E,
  ) {}

  static ok<T, E = never>(value: T): Result<T, E> {
    return new Result<T, E>(value, undefined);
  }

  static fail<T = never, E = Error>(error: E): Result<T, E> {
    return new Result<T, E>(undefined, error);
  }

  get isOk(): boolean {
    return this._error === undefined;
  }

  get isErr(): boolean {
    return this._error !== undefined;
  }

  unwrap(): T {
    if (this._error) throw this._error;
    return this._value!;
  }

  unwrapOr(defaultValue: T): T {
    return this.isOk ? this._value! : defaultValue;
  }

  map<U>(fn: (value: T) => U): Result<U, E> {
    return this.isOk
      ? Result.ok(fn(this._value!))
      : (this as unknown as Result<U, E>);
  }

  mapErr<F>(fn: (error: E) => F): Result<T, F> {
    return this.isOk
      ? (this as unknown as Result<T, F>)
      : Result.fail(fn(this._error!));
  }

  chain<U>(fn: (value: T) => Result<U, E>): Result<U, E> {
    return this.isOk ? fn(this._value!) : (this as unknown as Result<U, E>);
  }

  match<U>(handlers: { ok: (value: T) => U; err: (error: E) => U }): U {
    return this.isOk ? handlers.ok(this._value!) : handlers.err(this._error!);
  }
}

// Usage
const r = Result.ok(42);
const doubled = r.map((n) => n * 2).unwrapOr(0); // 84

const f = Result.fail<number>(new Error("failed"));
f.match({
  ok: (n) => console.log(n),
  err: (e) => console.error(e.message),
});
