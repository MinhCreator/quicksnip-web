class Opaque<Tag extends string> {
  private readonly __tag!: Tag;
}

type OpaqueType<T, Tag extends string> = T & Opaque<Tag>;

function createOpaque<T, Tag extends string>(value: T): OpaqueType<T, Tag> {
  return value as OpaqueType<T, Tag>;
}

type Email = OpaqueType<string, "Email">;
type Password = OpaqueType<string, "Password">;

function login(email: Email, password: Password) {}

const e = createOpaque<string, "Email">("user@example.com");
const p = createOpaque<string, "Password">("secret123");
login(e, p);
