const deferred = () => {
  let resolve, reject;
  const promise = new Promise((res, rej) => {
    resolve = res;
    reject = rej;
  });
  return { promise, resolve, reject };
};

const d = deferred();
setTimeout(() => d.resolve("done"), 1000);
await d.promise; // 'done'
