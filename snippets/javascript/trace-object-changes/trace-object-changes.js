const trace = (obj, label = "obj") =>
  new Proxy(obj, {
    get(target, prop) {
      console.log(`  ${label}.${String(prop)} (get)`);
      return target[prop];
    },
    set(target, prop, value) {
      console.log(`  ${label}.${String(prop)} = ${JSON.stringify(value)}`);
      target[prop] = value;
      return true;
    },
  });

const user = trace({ name: "Alice" }, "user");
user.name; // '  user.name (get)'
user.name = "Bob"; // '  user.name = "Bob"'
