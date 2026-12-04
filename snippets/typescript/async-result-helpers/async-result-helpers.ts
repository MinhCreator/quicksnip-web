async function tryCatch<T>(fn: () => Promise<T>): Promise<Result<T, Error>> {
  try {
    return Result.ok(await fn());
  } catch (e) {
    return Result.fail(e instanceof Error ? e : new Error(String(e)));
  }
}

const result = await tryCatch(() => fetchJSON<User>("/api/user"));
result.match({
  ok: (user) => console.log(user.name),
  err: (e) => console.error(e.message),
});
