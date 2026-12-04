const validate = (target, schema) =>
  new Proxy(target, {
    set(obj, prop, value) {
      const validator = schema[prop];
      if (validator && !validator(value)) {
        throw new TypeError(`Invalid value for ${prop}: ${value}`);
      }
      obj[prop] = value;
      return true;
    },
  });

const user = validate(
  {},
  {
    age: (v) => typeof v === "number" && v >= 0,
    email: (v) => typeof v === "string" && v.includes("@"),
  },
);

user.age = 25; // OK
user.age = -1; // TypeError
