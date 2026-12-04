const truncate = (str, maxLen, suffix = "...") =>
  str.length > maxLen ? str.slice(0, maxLen - suffix.length) + suffix : str;

truncate("Hello world", 8); // 'Hello...'
