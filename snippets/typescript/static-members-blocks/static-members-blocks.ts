class Config {
  private static cache = new Map<string, string>();

  static {
    // Static initialization block (ES2022+)
    this.cache.set("mode", "production");
    this.cache.set("version", "1.0.0");
  }

  static get(key: string): string | undefined {
    return this.cache.get(key);
  }

  static set(key: string, value: string): void {
    this.cache.set(key, value);
  }
}

Config.get("mode"); // 'production'
