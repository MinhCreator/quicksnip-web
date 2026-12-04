class ConcurrentExecutor {
  private running = 0;
  private queue: (() => Promise<unknown>)[] = [];

  constructor(private readonly concurrency: number) {}

  async run<T>(fn: () => Promise<T>): Promise<T> {
    return new Promise((resolve, reject) => {
      const task = async () => {
        try {
          const result = await fn();
          resolve(result);
        } catch (error) {
          reject(error);
        } finally {
          this.running--;
          this.dequeue();
        }
      };

      this.queue.push(task);
      this.dequeue();
    });
  }

  private dequeue(): void {
    while (this.running < this.concurrency && this.queue.length > 0) {
      const task = this.queue.shift()!;
      this.running++;
      task();
    }
  }

  get pending(): number {
    return this.queue.length;
  }

  get active(): number {
    return this.running;
  }
}

const executor = new ConcurrentExecutor(3);
const results = await Promise.all([
  executor.run(() => fetch("/api/a")),
  executor.run(() => fetch("/api/b")),
  executor.run(() => fetch("/api/c")),
  executor.run(() => fetch("/api/d")), // queued
]);
