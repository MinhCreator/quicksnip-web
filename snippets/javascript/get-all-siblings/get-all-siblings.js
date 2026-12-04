const siblings = (el) =>
  [...el.parentNode.childNodes].filter(
    (child) => child !== el && child.nodeType === 1,
  );
