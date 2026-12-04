type ToCamel<S extends string> = S extends `${infer A}_${infer B}`
  ? `${A}${Capitalize<ToCamel<B>>}`
  : S;

type SnakeCase = "user_name" | "first_name" | "last_name";
type CamelCase = ToCamel<SnakeCase>;
// 'userName' | 'firstName' | 'lastName'
