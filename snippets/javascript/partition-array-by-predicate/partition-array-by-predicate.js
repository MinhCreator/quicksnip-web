const partition = (arr, fn) =>
  arr.reduce(
    (acc, item) => {
      acc[fn(item) ? 0 : 1].push(item);
      return acc;
    },
    [[], []],
  );

partition([1, 2, 3, 4, 5], (n) => n % 2 === 0);
// [[2, 4], [1, 3, 5]]
