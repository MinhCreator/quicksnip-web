const logged = (target) =>
  new Proxy(target, {
    get(obj, prop) {
      console.log(`GET ${String(prop)}`);
      return Reflect.get(obj, prop);
    },
    set(obj, prop, value) {
      console.log(`SET ${String(prop)} = ${value}`);
      return Reflect.set(obj, prop, value);
    },
  });

const p = logged({ a: 1 });
p.a; // 'GET a'
p.b = 2; // 'SET b = 2'
