const logger = {
  debug: (...args) => console.debug("[DEBUG]", ...args),
  info: (...args) => console.info("[INFO]", ...args),
  warn: (...args) => console.warn("[WARN]", ...args),
  error: (...args) => console.error("[ERROR]", ...args),
  group: (label) => console.group(label),
  groupEnd: () => console.groupEnd(),
};

logger.info("App started");
