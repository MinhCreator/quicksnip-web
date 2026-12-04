const round = (num, decimals = 0) =>
  Number(`${Math.round(Number(`${num}e${decimals}`))}e-${decimals}`);

round(1.2345, 2); // 1.23
