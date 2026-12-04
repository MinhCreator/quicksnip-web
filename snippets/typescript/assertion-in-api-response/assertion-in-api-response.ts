interface ApiSuccess<T> {
  ok: true;
  data: T;
}
interface ApiError {
  ok: false;
  error: string;
}
type ApiResult<T> = ApiSuccess<T> | ApiError;

function assertOk<T>(result: ApiResult<T>): asserts result is ApiSuccess<T> {
  if (!result.ok) throw new Error(result.error);
}

const res: ApiResult<{ id: string }> = await fetchJSON("/api/user");
assertOk(res);
res.data.id; // narrowed safely
