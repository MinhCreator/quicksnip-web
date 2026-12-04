const pipe =
  (...fns) =>
  (value) =>
    fns.reduce((acc, fn) => fn(acc), value);

const add1 = (x) => x + 1;
const double = (x) => x * 2;
const add1ThenDouble = pipe(add1, double);
add1ThenDouble(3); // 8
