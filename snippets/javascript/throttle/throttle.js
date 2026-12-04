const throttle = (fn, interval) => {
  let lastCall = 0;
  return (...args) => {
    const now = Date.now();
    if (now - lastCall >= interval) {
      lastCall = now;
      fn(...args);
    }
  };
};

// Usage
const handleScroll = throttle(() => {
  console.log("Scrolled");
}, 200);
