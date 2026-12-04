const intersection = (a, b) => a.filter((x) => b.includes(x));

intersection([1, 2, 3], [2, 3, 4]); // [2, 3]
