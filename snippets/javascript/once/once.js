const once = (fn) => {
  let called = false;
  let result;
  return (...args) => {
    if (!called) {
      called = true;
      result = fn(...args);
    }
    return result;
  };
};

const initialize = once(() => console.log("Initialized"));
initialize(); // 'Initialized'
initialize(); // (nothing)
