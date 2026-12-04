abstract class Database {
  abstract connect(): Promise<void>;
  abstract query<T>(sql: string): Promise<T[]>;
  abstract close(): Promise<void>;

  async transaction<T>(fn: () => Promise<T>): Promise<T> {
    await this.query("BEGIN");
    try {
      const result = await fn();
      await this.query("COMMIT");
      return result;
    } catch (error) {
      await this.query("ROLLBACK");
      throw error;
    }
  }
}

class PostgresDB extends Database {
  async connect() {
    /* connect */
  }
  async query<T>(sql: string): Promise<T[]> {
    return [];
  }
  async close() {
    /* close */
  }
}
