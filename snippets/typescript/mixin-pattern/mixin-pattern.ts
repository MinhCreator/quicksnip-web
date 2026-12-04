type Constructor<T = object> = abstract new (...args: unknown[]) => T;

function Timestampable<TBase extends Constructor>(Base: TBase) {
  abstract class TimestampableClass extends Base {
    createdAt = new Date();
    updatedAt = new Date();

    touch(): void {
      this.updatedAt = new Date();
    }
  }
  return TimestampableClass;
}

function SoftDeletable<TBase extends Constructor>(Base: TBase) {
  class SoftDeletableClass extends Base {
    deletedAt: Date | null = null;

    softDelete(): void {
      this.deletedAt = new Date();
    }

    restore(): void {
      this.deletedAt = null;
    }

    get isDeleted(): boolean {
      return this.deletedAt !== null;
    }
  }
  return SoftDeletableClass;
}

class BaseEntity {
  constructor(public id: string) {}
}

class User extends Timestampable(SoftDeletable(BaseEntity)) {
  constructor(
    id: string,
    public name: string,
  ) {
    super(id);
  }
}

const user = new User("1", "Alice");
user.touch();
user.softDelete();
console.log(user.isDeleted); // true
