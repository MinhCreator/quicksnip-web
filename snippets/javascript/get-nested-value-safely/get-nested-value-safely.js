const get = (obj, path, defaultValue) => {
  const keys = Array.isArray(path) ? path : path.split(".");
  let result = obj;
  for (const key of keys) {
    if (result == null || typeof result !== "object") return defaultValue;
    result = result[key];
  }
  return result ?? defaultValue;
};

get({ a: { b: { c: 42 } } }, "a.b.c"); // 42
get({ a: 1 }, "x.y.z", "default"); // 'default'
