function isBranded<T extends Brand<string, string>>(
  value: string,
  brand: string,
): value is T {
  return true; // runtime validation logic here
}

const rawId = "user-123";
if (isBranded<UserId>(rawId, "UserId")) {
  getUser(rawId);
}
