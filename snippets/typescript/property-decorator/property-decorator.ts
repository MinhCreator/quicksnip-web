function format(formatFn: (value: unknown) => string) {
  return function (target: unknown, propertyKey: string) {
    let value: unknown;

    Object.defineProperty(target, propertyKey, {
      get() {
        return value;
      },
      set(newVal: unknown) {
        value = formatFn(newVal);
      },
    });
  };
}

class Product {
  @format((v) => `$${(v as number).toFixed(2)}`)
  price!: string;
}

const p = new Product();
p.price = 19.99;
console.log(p.price); // '$19.99'
