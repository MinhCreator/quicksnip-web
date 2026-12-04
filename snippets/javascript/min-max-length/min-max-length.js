const validateLength = (str, min, max) => {
  if (str.length < min) throw new Error(`Minimum ${min} characters required`);
  if (str.length > max) throw new Error(`Maximum ${max} characters allowed`);
};
