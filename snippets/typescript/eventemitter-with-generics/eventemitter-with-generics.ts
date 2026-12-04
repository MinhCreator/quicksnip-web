class EventBus<Events extends Record<string, (...args: unknown[]) => void>> {
  private handlers = new Map<keyof Events, Set<Events[keyof Events]>>();

  on<K extends keyof Events>(event: K, handler: Events[K]): () => void {
    if (!this.handlers.has(event)) this.handlers.set(event, new Set());
    this.handlers.get(event)!.add(handler);
    return () => this.handlers.get(event)?.delete(handler);
  }

  once<K extends keyof Events>(event: K, handler: Events[K]): void {
    const wrapper = ((...args: Parameters<Events[K]>) => {
      handler(...args);
      this.handlers.get(event)?.delete(wrapper as Events[K]);
    }) as Events[K];
    this.on(event, wrapper);
  }

  emit<K extends keyof Events>(event: K, ...args: Parameters<Events[K]>): void {
    this.handlers.get(event)?.forEach((handler) => handler(...args));
  }

  off<K extends keyof Events>(event: K, handler: Events[K]): void {
    this.handlers.get(event)?.delete(handler);
  }

  clear(event?: keyof Events): void {
    if (event) this.handlers.delete(event);
    else this.handlers.clear();
  }
}

type MyEvents = {
  dataLoaded: (data: { id: string }) => void;
  progress: (pct: number) => void;
  error: (message: string, code: number) => void;
};

const bus = new EventBus<MyEvents>();
bus.on("progress", (pct) => console.log(`${pct}%`));
bus.emit("progress", 50);
