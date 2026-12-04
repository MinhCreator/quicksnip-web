const difference = (a, b) => a.filter((x) => !b.includes(x));

difference([1, 2, 3], [2, 3, 4]); // [1]
