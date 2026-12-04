const createElement = (tag, attrs = {}, children = []) => {
  const el = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs)) {
    if (key.startsWith("on")) {
      el.addEventListener(key.slice(2).toLowerCase(), value);
    } else if (key === "className") {
      el.className = value;
    } else {
      el.setAttribute(key, value);
    }
  }
  for (const child of children) {
    el.append(
      typeof child === "string" ? document.createTextNode(child) : child,
    );
  }
  return el;
};

const btn = createElement(
  "button",
  {
    className: "btn",
    onClick: () => alert("Clicked"),
  },
  ["Click me"],
);
