const flatten = (arr, depth = Infinity) =>
  Array.isArray(arr)
    ? depth > 0
      ? arr.reduce((acc, item) => acc.concat(flatten(item, depth - 1)), [])
      : arr
    : [arr];

flatten([1, [2, [3, [4]]]], 2); // [1, 2, 3, [4]]
flatten([1, [2, [3, [4]]]]); // [1, 2, 3, 4]
