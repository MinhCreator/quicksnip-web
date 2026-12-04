const negate =
  (fn) =>
  (...args) =>
    !fn(...args);

const isEven = (n) => n % 2 === 0;
[1, 2, 3, 4].filter(negate(isEven)); // [1, 3]
