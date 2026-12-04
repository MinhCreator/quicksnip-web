class AsyncQueue<T> {
  private items: T[] = [];
  private resolvers: ((value: T) => void)[] = [];

  push(item: T): void {
    if (this.resolvers.length > 0) {
      const resolve = this.resolvers.shift()!;
      resolve(item);
    } else {
      this.items.push(item);
    }
  }

  async pop(): Promise<T> {
    if (this.items.length > 0) {
      return this.items.shift()!;
    }
    return new Promise((resolve) => {
      this.resolvers.push(resolve);
    });
  }

  get size(): number {
    return this.items.length;
  }

  get pending(): number {
    return this.resolvers.length;
  }
}

const queue = new AsyncQueue<string>();
queue.push("hello");
const item = await queue.pop(); // 'hello'
