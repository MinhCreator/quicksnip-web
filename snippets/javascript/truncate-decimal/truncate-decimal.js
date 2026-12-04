const truncateDecimal = (num, decimals) =>
  Math.trunc(num * 10 ** decimals) / 10 ** decimals;

truncateDecimal(1.2345, 2); // 1.23
