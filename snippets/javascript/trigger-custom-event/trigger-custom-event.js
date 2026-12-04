const triggerEvent = (el, name, detail = {}) => {
  const event = new CustomEvent(name, {
    detail,
    bubbles: true,
    cancelable: true,
  });
  el.dispatchEvent(event);
};

triggerEvent(document, "user:login", { userId: 42 });
document.addEventListener("user:login", (e) => console.log(e.detail));
