declare const _brand: unique symbol;

type Branded<T, B extends string> = T & { [_brand]: B };

type UserId = Branded<string, "UserId">;
type OrderId = Branded<string, "OrderId">;

function userId(id: string): UserId {
  return id as UserId;
}

function orderId(id: string): OrderId {
  return id as OrderId;
}
