const mask = (str, visible = 4, maskChar = "*") =>
  str.slice(0, visible).padEnd(str.length, maskChar);

mask("1234567890"); // '1234******'
mask("credit-card", 6, "#"); // 'credit######'
