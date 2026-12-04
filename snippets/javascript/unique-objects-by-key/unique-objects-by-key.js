const uniqueBy = (arr, key) => [
  ...new Map(arr.map((item) => [item[key], item])).values(),
];

uniqueBy([{ id: 1 }, { id: 1 }, { id: 2 }], "id");
// [{ id: 1 }, { id: 2 }]
