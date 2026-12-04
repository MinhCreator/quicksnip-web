const capitalizeWords = (str) => str.replace(/\b\w/g, (c) => c.toUpperCase());

capitalizeWords("hello world"); // 'Hello World'
