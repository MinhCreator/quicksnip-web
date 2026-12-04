if (!Array.prototype.flat) {
  Object.defineProperty(Array.prototype, "flat", {
    value(depth = 1) {
      return this.reduce(
        (acc, val) =>
          acc.concat(
            Array.isArray(val) && depth > 1 ? val.flat(depth - 1) : val,
          ),
        [],
      );
    },
  });
}
