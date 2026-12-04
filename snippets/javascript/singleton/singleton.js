const singleton = (fn) => {
  let instance;
  return (...args) => {
    if (!instance) instance = fn(...args);
    return instance;
  };
};

const createDb = singleton(() => ({ connection: "connected" }));
const db1 = createDb();
const db2 = createDb();
db1 === db2; // true
