class Semaphore {
  private current: number;

  constructor(private readonly max: number) {
    this.current = max;
  }

  async acquire(): Promise<() => void> {
    if (this.current > 0) {
      this.current--;
      return this.release.bind(this);
    }

    return new Promise<() => void>((resolve) => {
      const tryAcquire = () => {
        if (this.current > 0) {
          this.current--;
          resolve(this.release.bind(this));
        } else {
          setTimeout(tryAcquire, 0);
        }
      };
      setTimeout(tryAcquire, 0);
    });
  }

  private release(): void {
    this.current++;
  }

  async withLock<T>(fn: () => Promise<T>): Promise<T> {
    const release = await this.acquire();
    try {
      return await fn();
    } finally {
      release();
    }
  }
}
