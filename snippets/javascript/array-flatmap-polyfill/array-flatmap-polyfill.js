if (!Array.prototype.flatMap) {
  Object.defineProperty(Array.prototype, "flatMap", {
    value(fn) {
      return this.reduce((acc, val, i, arr) => acc.concat(fn(val, i, arr)), []);
    },
  });
}
