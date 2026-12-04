class UserId {
  private readonly __brand!: "UserId";
  constructor(public readonly value: string) {}
}

class ProductId {
  private readonly __brand!: "ProductId";
  constructor(public readonly value: string) {}
}

function findUser(id: UserId) {
  /* ... */
}

const userId = new UserId("u1");
findUser(userId);
// findUser(new ProductId('p1')); // Error - different brand
