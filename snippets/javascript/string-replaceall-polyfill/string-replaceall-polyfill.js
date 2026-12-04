if (!String.prototype.replaceAll) {
  Object.defineProperty(String.prototype, "replaceAll", {
    value(search, replacement) {
      if (search instanceof RegExp && !search.flags.includes("g")) {
        throw new TypeError("replaceAll must have global flag");
      }
      const regex = search instanceof RegExp ? search : new RegExp(search, "g");
      return this.replace(regex, replacement);
    },
  });
}
