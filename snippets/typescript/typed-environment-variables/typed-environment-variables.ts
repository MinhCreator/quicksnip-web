interface EnvConfig {
  NODE_ENV: "development" | "production" | "test";
  PORT: number;
  DATABASE_URL: string;
  JWT_SECRET: string;
  API_KEY: string;
  CORS_ORIGINS: string[];
  LOG_LEVEL: "debug" | "info" | "warn" | "error";
  REDIS_URL?: string;
}

function loadConfig(): EnvConfig {
  const env = process.env;

  return {
    NODE_ENV: parseEnum(env.NODE_ENV, ["development", "production", "test"]),
    PORT: parseNumber(env.PORT, 3000),
    DATABASE_URL: parseString(env.DATABASE_URL),
    JWT_SECRET: parseString(env.JWT_SECRET),
    API_KEY: parseString(env.API_KEY),
    CORS_ORIGINS: parseArray(env.CORS_ORIGINS, ","),
    LOG_LEVEL: parseEnum(
      env.LOG_LEVEL,
      ["debug", "info", "warn", "error"],
      "info",
    ),
    REDIS_URL: env.REDIS_URL,
  };
}

function parseString(value: string | undefined, fallback?: string): string {
  if (value === undefined && fallback === undefined)
    throw new Error("Required env var missing");
  return value ?? fallback!;
}

function parseNumber(value: string | undefined, fallback?: number): number {
  if (value === undefined && fallback === undefined)
    throw new Error("Required env var missing");
  const n = Number(value ?? fallback);
  if (isNaN(n)) throw new Error(`Invalid number: ${value}`);
  return n;
}

function parseEnum<T extends string>(
  value: string | undefined,
  valid: readonly T[],
  fallback?: T,
): T {
  if (value === undefined && fallback === undefined)
    throw new Error("Required env var missing");
  const v = (value ?? fallback) as T;
  if (!valid.includes(v))
    throw new Error(`Invalid value: ${v}. Expected: ${valid.join(" | ")}`);
  return v;
}

function parseArray(value: string | undefined, separator: string): string[] {
  if (!value) return [];
  return value
    .split(separator)
    .map((s) => s.trim())
    .filter(Boolean);
}

export const config = loadConfig();
