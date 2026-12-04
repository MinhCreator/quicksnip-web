import { useState } from "react";

export function useCounter(initialValue = 0) {
  const [count, setCount] = useState(initialValue);

  const increment = () => setCount((prev) => prev + 1);
  const decrement = () => setCount((prev) => prev - 1);
  const reset = () => setCount(initialValue);
  const set = (n) => setCount(n);

  return { count, increment, decrement, reset, set };
}

// Usage:
// const { count, increment, decrement, reset } = useCounter(10);
