type Result<T, E = Error> = { ok: true; value: T } | { ok: false; error: E };

function success<T>(value: T): Result<T, never> {
  return { ok: true, value };
}

function failure<E>(error: E): Result<never, E> {
  return { ok: false, error };
}

function safeParse<T>(json: string): Result<T, SyntaxError> {
  try {
    return success(JSON.parse(json) as T);
  } catch (e) {
    return failure(
      e instanceof SyntaxError ? e : new SyntaxError("Parse failed"),
    );
  }
}

const parsed = safeParse<{ a: number }>('{"a":1}');
if (parsed.ok) {
  console.log(parsed.value.a); // narrowed
} else {
  console.error(parsed.error.message);
}
