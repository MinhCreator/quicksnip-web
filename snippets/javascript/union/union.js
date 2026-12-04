const union = (a, b) => [...new Set([...a, ...b])];

union([1, 2, 3], [2, 3, 4]); // [1, 2, 3, 4]
