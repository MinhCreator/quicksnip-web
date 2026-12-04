type ExtractId<T extends string> =
  T extends `/api/${infer Resource}/${infer Id}`
    ? { resource: Resource; id: Id }
    : never;

type UserId = ExtractId<"/api/users/123">;
// { resource: "users"; id: "123" }
