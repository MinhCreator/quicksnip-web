interface Provider<T> {
  (): T;
}

function singleton<T>(provider: Provider<T>): Provider<T> {
  let instance: T;
  let initialized = false;
  return () => {
    if (!initialized) {
      instance = provider();
      initialized = true;
    }
    return instance;
  };
}

function factory<T>(provider: Provider<T>): Provider<T> {
  return provider;
}

const dbProvider = singleton(() => new PostgresDB());
const loggerProvider = singleton(() => new ConsoleLogger());
const userServiceProvider = factory(
  () => new UserService(dbProvider(), loggerProvider()),
);

// Usage
const userService = userServiceProvider();
