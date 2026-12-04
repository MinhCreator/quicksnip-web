const move = (arr, from, to) => {
  const a = [...arr];
  const [item] = a.splice(from, 1);
  a.splice(to, 0, item);
  return a;
};

move([1, 2, 3, 4], 0, 2); // [2, 3, 1, 4]
