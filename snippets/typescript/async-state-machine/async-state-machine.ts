type AsyncState<T, E = Error> =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; data: T }
  | { status: "error"; error: E };

class AsyncManager<T, E = Error> {
  private state: AsyncState<T, E> = { status: "idle" };

  get data() {
    return this.state.status === "success" ? this.state.data : null;
  }

  get isLoading() {
    return this.state.status === "loading";
  }

  get error() {
    return this.state.status === "error" ? this.state.error : null;
  }

  setLoading() {
    this.state = { status: "loading" };
  }
  setSuccess(data: T) {
    this.state = { status: "success", data };
  }
  setError(error: E) {
    this.state = { status: "error", error };
  }
}
