const snakeCase = (str) =>
  str
    .replace(/([A-Z])/g, "_$1")
    .toLowerCase()
    .replace(/[-_\s]+/g, "_")
    .replace(/^_|_$/g, "");

snakeCase("helloWorld"); // 'hello_world'
