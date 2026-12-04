type Token<T> = string & { __type?: T };

function createToken<T>(name: string): Token<T> {
  return name as Token<T>;
}

class Container {
  private services = new Map<string, unknown>();

  register<T>(token: Token<T>, factory: () => T): void {
    this.services.set(token, factory);
  }

  registerSingleton<T>(token: Token<T>, factory: () => T): void {
    let instance: T | null = null;
    this.services.set(token, () => {
      if (!instance) instance = factory();
      return instance;
    });
  }

  resolve<T>(token: Token<T>): T {
    const factory = this.services.get(token);
    if (!factory) throw new Error(`Service not found: ${token}`);
    return (factory as () => T)();
  }
}

// Define tokens
const DB_TOKEN = createToken<Database>("db");
const LOGGER_TOKEN = createToken<Logger>("logger");
const USER_SERVICE_TOKEN = createToken<UserService>("userService");

// Setup container
const container = new Container();
container.registerSingleton(DB_TOKEN, () => new PostgresDB());
container.registerSingleton(LOGGER_TOKEN, () => new ConsoleLogger());
container.register(
  USER_SERVICE_TOKEN,
  () =>
    new UserService(
      container.resolve(DB_TOKEN),
      container.resolve(LOGGER_TOKEN),
    ),
);
