const clamp = (num, min, max) => Math.min(Math.max(num, min), max);

clamp(5, 0, 10); // 5
clamp(-5, 0, 10); // 0
clamp(15, 0, 10); // 10
