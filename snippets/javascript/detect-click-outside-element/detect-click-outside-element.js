const onClickOutside = (el, handler) => {
  const listener = (e) => {
    if (!el.contains(e.target)) handler(e);
  };
  document.addEventListener("click", listener);
  return () => document.removeEventListener("click", listener);
};

const cleanup = onClickOutside(document.getElementById("modal"), () =>
  console.log("Clicked outside"),
);
