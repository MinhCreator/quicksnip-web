type DeepReadonly<T> = {
  readonly [K in keyof T]: T[K] extends Record<string, unknown> | Array<unknown>
    ? DeepReadonly<T[K]>
    : T[K];
};

interface Config {
  db: { host: string; port: number };
  features: string[];
}
type ReadonlyConfig = DeepReadonly<Config>;
