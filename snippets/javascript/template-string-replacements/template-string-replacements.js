const template = (str, data) =>
  str.replace(/\{\{(\w+)\}\}/g, (_, key) => data[key] ?? "");

template("Hello {{name}}!", { name: "World" }); // 'Hello World!'
