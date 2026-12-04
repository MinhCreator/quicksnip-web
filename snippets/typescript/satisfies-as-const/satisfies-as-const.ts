const config = {
  api: "https://api.example.com",
  timeout: 5000,
  retries: 3,
} as const satisfies Record<string, string | number>;

type Config = typeof config;
// type: { readonly api: string; readonly timeout: number; readonly retries: number }
