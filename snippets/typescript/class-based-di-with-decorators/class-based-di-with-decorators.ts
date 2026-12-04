const INJECT_METADATA_KEY = Symbol("inject");

function inject(token: string) {
  return function (
    target: unknown,
    propertyKey: string,
    parameterIndex: number,
  ) {
    const existing = Reflect.getOwnMetadata(INJECT_METADATA_KEY, target) ?? [];
    existing[parameterIndex] = token;
    Reflect.defineMetadata(INJECT_METADATA_KEY, existing, target);
  };
}

class DIContainer {
  private instances = new Map<string, unknown>();
  private factories = new Map<string, () => unknown>();

  register<T>(token: string, factory: () => T): void {
    this.factories.set(token, factory);
  }

  resolve<T>(token: string): T {
    if (this.instances.has(token)) return this.instances.get(token) as T;

    const factory = this.factories.get(token);
    if (!factory) throw new Error(`No factory registered for ${token}`);

    const instance = factory();
    this.instances.set(token, instance);
    return instance as T;
  }

  create<T>(ctor: new (...args: unknown[]) => T): T {
    const paramTokens: string[] =
      Reflect.getOwnMetadata(INJECT_METADATA_KEY, ctor) ?? [];
    const params = paramTokens.map((t) => this.resolve(t));
    return new ctor(...params);
  }
}

// Usage
class Logger {
  log(msg: string) {
    console.log(msg);
  }
}

class UserService {
  constructor(@inject("logger") private logger: Logger) {}

  getUser(id: string) {
    this.logger.log(`Fetching user ${id}`);
    return { id, name: "Alice" };
  }
}

const di = new DIContainer();
di.register("logger", () => new Logger());
di.register("userService", () => di.create(UserService));

const svc = di.resolve<UserService>("userService");
svc.getUser("1");
