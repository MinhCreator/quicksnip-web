type EventMap = Record<string, unknown[]>;

class TypedEventEmitter<T extends EventMap> {
  private listeners: { [K in keyof T]?: Set<(...args: T[K]) => void> } = {};

  on<K extends keyof T>(
    event: K,
    listener: (...args: T[K]) => void,
  ): () => void {
    if (!this.listeners[event]) this.listeners[event] = new Set();
    this.listeners[event]!.add(listener);
    return () => this.off(event, listener);
  }

  off<K extends keyof T>(event: K, listener: (...args: T[K]) => void): void {
    this.listeners[event]?.delete(listener);
  }

  emit<K extends keyof T>(event: K, ...args: T[K]): void {
    this.listeners[event]?.forEach((listener) => listener(...args));
  }

  once<K extends keyof T>(event: K, listener: (...args: T[K]) => void): void {
    const wrapper = (...args: T[K]) => {
      listener(...args);
      this.off(event, wrapper);
    };
    this.on(event, wrapper);
  }

  removeAllListeners<K extends keyof T>(event?: K): void {
    if (event) {
      delete this.listeners[event];
    } else {
      this.listeners = {};
    }
  }
}

// Usage
interface AppEvents {
  userLogin: [user: { id: string; name: string }];
  userLogout: [userId: string];
  error: [error: Error, context?: string];
}

const emitter = new TypedEventEmitter<AppEvents>();
const unsub = emitter.on("userLogin", (user) => {
  console.log(`${user.name} logged in`);
});
emitter.emit("userLogin", { id: "1", name: "Alice" });
unsub();
