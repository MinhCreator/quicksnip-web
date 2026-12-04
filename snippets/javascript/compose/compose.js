const compose =
  (...fns) =>
  (value) =>
    fns.reduceRight((acc, fn) => fn(acc), value);

const doubleThenAdd1 = compose(add1, double);
doubleThenAdd1(3); // 7
