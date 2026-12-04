const setUnion = (a, b) => new Set([...a, ...b]);
const setIntersection = (a, b) => new Set([...a].filter((x) => b.has(x)));
const setDifference = (a, b) => new Set([...a].filter((x) => !b.has(x)));
const setSymmetricDiff = (a, b) =>
  new Set([...a, ...b].filter((x) => !(a.has(x) && b.has(x))));
