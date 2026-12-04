const groupBy = (arr, fn) =>
  arr.reduce((acc, item) => {
    const key = typeof fn === "function" ? fn(item) : item[fn];
    (acc[key] ||= []).push(item);
    return acc;
  }, {});

groupBy([{ type: "a" }, { type: "b" }, { type: "a" }], "type");
// { a: [{ type: 'a' }, { type: 'a' }], b: [{ type: 'b' }] }
