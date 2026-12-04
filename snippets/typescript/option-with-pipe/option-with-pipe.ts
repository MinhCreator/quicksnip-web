function pipe2<A, B>(a: Option<A>, fn: (a: A) => Option<B>): Option<B> {
  return a.chain(fn);
}

function safeDivide(a: number, b: number): Option<number> {
  return b === 0 ? Option.none() : Option.some(a / b);
}

const result = pipe2(Option.some(10), (n) => safeDivide(n, 2)).unwrapOr(0); // 5
