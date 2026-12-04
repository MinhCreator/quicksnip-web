type Brand<T, B> = T & { __brand: B };

type UserId = Brand<string, "UserId">;
type Email = Brand<string, "Email">;

function createUserId(id: string): UserId {
  return id as UserId;
}

function getUser(id: UserId): void {
  console.log(id);
}

const id = createUserId("abc123");
getUser(id);
// getUser('raw-string'); // Error - not branded
