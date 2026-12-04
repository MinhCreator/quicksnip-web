class AsyncPool {
  constructor(concurrency) {
    this.concurrency = concurrency;
    this.queue = [];
    this.active = 0;
  }

  async run(fn) {
    this.queue.push(fn);
    return this._next();
  }

  async _next() {
    if (this.active >= this.concurrency || this.queue.length === 0) return;
    const fn = this.queue.shift();
    this.active++;
    try {
      return await fn();
    } finally {
      this.active--;
      this._next();
    }
  }
}

const pool = new AsyncPool(2);
pool.run(() => fetch("/api/a"));
pool.run(() => fetch("/api/b"));
pool.run(() => fetch("/api/c"));
