const validateRange = (num, min, max) => {
  if (typeof num !== "number") throw new Error("Value must be a number");
  if (num < min || num > max)
    throw new Error(`Value must be between ${min} and ${max}`);
};
