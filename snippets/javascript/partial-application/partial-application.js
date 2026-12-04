const partial =
  (fn, ...presetArgs) =>
  (...laterArgs) =>
    fn(...presetArgs, ...laterArgs);

const power = (base, exp) => base ** exp;
const square = partial(power, 2);
square(3); // 8 (2^3)
