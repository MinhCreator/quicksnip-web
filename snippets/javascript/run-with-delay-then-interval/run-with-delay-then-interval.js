const delayThenInterval = (fn, delay, interval) => {
  setTimeout(() => {
    fn();
    setInterval(fn, interval);
  }, delay);
};

delayThenInterval(() => console.log("tick"), 2000, 1000);
