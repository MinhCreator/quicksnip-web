const onResize = (fn, delay = 200) => {
  const handler = debounce(fn, delay);
  window.addEventListener("resize", handler);
  return () => window.removeEventListener("resize", handler);
};

const cleanup = onResize(() => console.log(window.innerWidth));
