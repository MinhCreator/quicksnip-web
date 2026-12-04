const curry = (fn, arity = fn.length, ...args) =>
  args.length >= arity
    ? fn(...args)
    : (...more) => curry(fn, arity, ...args, ...more);

const add = curry((a, b, c) => a + b + c);
add(1)(2)(3); // 6
add(1, 2)(3); // 6
