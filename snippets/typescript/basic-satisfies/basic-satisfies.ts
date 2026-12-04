const palette = {
  red: [255, 0, 0],
  green: "#00ff00",
  blue: [0, 0, 255],
} satisfies Record<string, string | number[]>;

// palette.green // string (narrowed, not string | number[])
// palette.red   // number[] (narrowed)
