const sortBy = (arr, key, order = "asc") =>
  [...arr].sort((a, b) =>
    order === "asc" ? (a[key] > b[key] ? 1 : -1) : b[key] > a[key] ? 1 : -1,
  );

sortBy([{ name: "Bob" }, { name: "Alice" }], "name");
// [{ name: 'Alice' }, { name: 'Bob' }]
