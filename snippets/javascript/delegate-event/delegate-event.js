const delegate = (parent, selector, eventType, handler) => {
  parent.addEventListener(eventType, (e) => {
    const target = e.target.closest(selector);
    if (target && parent.contains(target)) {
      handler(e, target);
    }
  });
};

delegate(document.getElementById("list"), "li.item", "click", (e, el) => {
  console.log("Clicked:", el.textContent);
});
