const safeInterval = (fn, delay) => {
  let timer;
  const run = async () => {
    await fn();
    timer = setTimeout(run, delay);
  };
  timer = setTimeout(run, delay);
  return () => clearTimeout(timer);
};

const stop = safeInterval(async () => {
  await fetch("/api/ping");
}, 5000);
