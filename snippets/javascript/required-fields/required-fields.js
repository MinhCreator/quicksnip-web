const validateRequired = (obj, fields) => {
  const missing = fields.filter(
    (f) =>
      !(f in obj) || obj[f] === undefined || obj[f] === null || obj[f] === "",
  );
  if (missing.length > 0) {
    throw new Error(`Missing required fields: ${missing.join(", ")}`);
  }
  return true;
};

validateRequired({ name: "Alice" }, ["name", "email"]);
// Error: Missing required fields: email
