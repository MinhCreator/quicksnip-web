const isEmpty = (obj) =>
  obj && typeof obj === "object" && !Array.isArray(obj)
    ? Object.keys(obj).length === 0
    : !obj;

isEmpty({}); // true
isEmpty({ a: 1 }); // false
