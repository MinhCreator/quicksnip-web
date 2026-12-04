const daysBetween = (d1, d2) =>
  Math.round(Math.abs((d2 - d1) / (1000 * 60 * 60 * 24)));

daysBetween(new Date("2026-01-01"), new Date("2026-12-31")); // 364
