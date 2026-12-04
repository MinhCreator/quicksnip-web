type MessageHandler<T> = (data: T) => void;

class TypedWebSocket<T extends Record<string, unknown>> {
  private ws: WebSocket;
  private handlers = new Map<keyof T, Set<MessageHandler<unknown>>>();

  constructor(url: string) {
    this.ws = new WebSocket(url);
    this.ws.onmessage = (event) => {
      const message = JSON.parse(event.data) as {
        type: keyof T;
        payload: unknown;
      };
      this.handlers
        .get(message.type)
        ?.forEach((handler) => handler(message.payload));
    };
  }

  on<K extends keyof T>(type: K, handler: MessageHandler<T[K]>): () => void {
    if (!this.handlers.has(type)) this.handlers.set(type, new Set());
    this.handlers.get(type)!.add(handler as MessageHandler<unknown>);
    return () =>
      this.handlers.get(type)?.delete(handler as MessageHandler<unknown>);
  }

  send<K extends keyof T>(type: K, payload: T[K]): void {
    this.ws.send(JSON.stringify({ type, payload }));
  }

  close(): void {
    this.ws.close();
  }
}

interface WSEvents {
  message: { text: string; userId: string };
  typing: { userId: string };
  status: { userId: string; online: boolean };
}

const ws = new TypedWebSocket<WSEvents>("wss://chat.example.com");
ws.on("message", (data) => console.log(data.text));
ws.send("message", { text: "Hello", userId: "u1" });
