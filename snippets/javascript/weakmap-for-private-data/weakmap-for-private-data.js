const privates = new WeakMap();

class Person {
  constructor(name) {
    privates.set(this, { name });
  }

  getName() {
    return privates.get(this).name;
  }
}
