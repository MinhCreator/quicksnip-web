if (!window.requestIdleCallback) {
  window.requestIdleCallback = (fn) => {
    const start = Date.now();
    return setTimeout(() => {
      fn({
        didTimeout: false,
        timeRemaining: () => Math.max(0, 50 - (Date.now() - start)),
      });
    }, 1);
  };
  window.cancelIdleCallback = (id) => clearTimeout(id);
}
