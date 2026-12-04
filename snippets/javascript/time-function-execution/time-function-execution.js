const time = async (fn) => {
  const start = performance.now();
  const result = await fn();
  const duration = performance.now() - start;
  return { result, duration };
};

const { result, duration } = await time(() => someExpensiveOp());
console.log(`Took ${duration}ms`);
