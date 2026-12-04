enum Direction {
  Up = 1,
  Down,
  Left,
  Right,
}

// Usage
const dir: Direction = Direction.Up;
const name = Direction[1]; // 'Up' (reverse mapping)
