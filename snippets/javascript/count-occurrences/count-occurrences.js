const countOccurrences = (str, substr) =>
  (str.match(new RegExp(substr, "g")) || []).length;

countOccurrences("hello world hello", "hello"); // 2
