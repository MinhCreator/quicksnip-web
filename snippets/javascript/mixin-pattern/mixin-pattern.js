const TimestampMixin = (Base) =>
  class extends Base {
    createdAt = new Date();
    updatedAt = new Date();

    touch() {
      this.updatedAt = new Date();
    }
  };

class User extends TimestampMixin(class {}) {
  constructor(name) {
    super();
    this.name = name;
  }
}

const user = new User("Alice");
console.log(user.createdAt);
