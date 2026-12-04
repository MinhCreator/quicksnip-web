class AsyncLazy<T> {
  private promise: Promise<T> | null = null;

  constructor(private readonly factory: () => Promise<T>) {}

  get value(): Promise<T> {
    if (!this.promise) {
      this.promise = this.factory();
    }
    return this.promise;
  }

  get isStarted(): boolean {
    return this.promise !== null;
  }

  async reset(): Promise<void> {
    this.promise = null;
  }
}

const lazy = new AsyncLazy(async () => {
  const res = await fetch("/api/data");
  return res.json();
});

// First call triggers fetch
const data1 = await lazy.value;
// Second call uses cached promise
const data2 = await lazy.value;
