const scrollToEl = (el, behavior = "smooth") =>
  el.scrollIntoView({ behavior, block: "start" });
