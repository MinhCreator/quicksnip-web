const countdown = (seconds, onTick, onComplete) => {
  const interval = setInterval(() => {
    seconds--;
    onTick(seconds);
    if (seconds <= 0) {
      clearInterval(interval);
      onComplete();
    }
  }, 1000);
  return () => clearInterval(interval);
};

const stop = countdown(
  10,
  (s) => console.log(`${s}s remaining`),
  () => console.log("Done!"),
);
