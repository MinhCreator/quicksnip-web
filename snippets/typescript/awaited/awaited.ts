type AsyncData = Promise<Promise<string>>;
type Data = Awaited<AsyncData>; // string

async function fetchUser(): Promise<{ id: string }> {
  return { id: "1" };
}
type UserData = Awaited<ReturnType<typeof fetchUser>>; // { id: string }
