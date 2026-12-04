class Result {
  static ok(value) {
    return new Result(true, value, null);
  }

  static fail(error) {
    return new Result(false, null, error);
  }

  constructor(isOk, value, error) {
    this.isOk = isOk;
    this.value = value;
    this.error = error;
  }

  get isFail() {
    return !this.isOk;
  }

  unwrap() {
    if (this.isFail) throw this.error;
    return this.value;
  }

  unwrapOr(defaultValue) {
    return this.isOk ? this.value : defaultValue;
  }

  map(fn) {
    return this.isOk ? Result.ok(fn(this.value)) : this;
  }

  chain(fn) {
    return this.isOk ? fn(this.value) : this;
  }

  match({ ok, fail }) {
    return this.isOk ? ok(this.value) : fail(this.error);
  }
}

function divide(a, b) {
  if (b === 0) return Result.fail(new Error("Division by zero"));
  return Result.ok(a / b);
}

const r = divide(10, 2);
r.match({
  ok: (val) => console.log(val),
  fail: (err) => console.error(err.message),
});
