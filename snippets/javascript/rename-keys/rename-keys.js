const renameKeys = (obj, keyMap) =>
  Object.fromEntries(
    Object.entries(obj).map(([key, value]) => [keyMap[key] || key, value]),
  );

renameKeys({ firstName: "Alice" }, { firstName: "name" });
// { name: 'Alice' }
