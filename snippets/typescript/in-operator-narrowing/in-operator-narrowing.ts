interface Square {
  kind: "square";
  size: number;
}
interface Circle {
  kind: "circle";
  radius: number;
}

function area(shape: Square | Circle): number {
  if ("size" in shape) {
    return shape.size ** 2;
  }
  return Math.PI * shape.radius ** 2;
}
