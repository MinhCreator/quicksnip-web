const camelCase = (str) =>
  str
    .replace(/[-_\s]+(.)?/g, (_, c) => (c ? c.toUpperCase() : ""))
    .replace(/^[A-Z]/, (c) => c.toLowerCase());

camelCase("hello-world"); // 'helloWorld'
camelCase("Hello World"); // 'helloWorld'
