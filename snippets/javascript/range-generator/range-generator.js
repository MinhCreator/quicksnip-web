function* rangeGen(start, end, step = 1) {
  for (let i = start; i < end; i += step) {
    yield i;
  }
}

for (const n of rangeGen(0, 5)) {
  console.log(n); // 0, 1, 2, 3, 4
}
