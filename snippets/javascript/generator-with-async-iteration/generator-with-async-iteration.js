async function* asyncGenerator() {
  let i = 0;
  while (i < 5) {
    await sleep(500);
    yield i++;
  }
}

for await (const val of asyncGenerator()) {
  console.log(val);
}
