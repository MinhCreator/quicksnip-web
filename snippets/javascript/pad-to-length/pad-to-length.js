const pad = (str, len, char = " ") =>
  str
    .padStart(Math.floor((len - str.length) / 2) + str.length, char)
    .padEnd(len, char);

pad("hello", 11); // '   hello   '
pad("hi", 7, "-"); // '---hi--'
