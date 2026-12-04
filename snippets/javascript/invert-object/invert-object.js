const invert = (obj) =>
  Object.fromEntries(Object.entries(obj).map(([k, v]) => [v, k]));

invert({ a: 1, b: 2 }); // { 1: 'a', 2: 'b' }
