const toggle = (arr, item) =>
  arr.includes(item) ? arr.filter((x) => x !== item) : [...arr, item];

toggle([1, 2, 3], 2); // [1, 3]
toggle([1, 3], 2); // [1, 3, 2]
