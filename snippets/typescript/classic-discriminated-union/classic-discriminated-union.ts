type ApiResponse<T> =
  | { status: "success"; data: T }
  | { status: "error"; error: string; code: number }
  | { status: "loading" };

function handleResponse<T>(response: ApiResponse<T>) {
  switch (response.status) {
    case "success":
      return response.data;
    case "error":
      console.error(`${response.code}: ${response.error}`);
      return null;
    case "loading":
      return null;
  }
}
