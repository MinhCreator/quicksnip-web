interface Dictionary<T> {
  [key: string]: T;
}

const dict: Dictionary<number> = { a: 1, b: 2 };

// Specific + index
interface Config {
  mode: "dev" | "prod";
  [key: string]: unknown;
}
