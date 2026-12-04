const readonly = (target) =>
  new Proxy(target, {
    set() {
      throw new Error("Object is readonly");
    },
    deleteProperty() {
      throw new Error("Object is readonly");
    },
    defineProperty() {
      throw new Error("Object is readonly");
    },
  });

const config = readonly({ apiKey: "secret" });
config.apiKey = "new"; // Error
