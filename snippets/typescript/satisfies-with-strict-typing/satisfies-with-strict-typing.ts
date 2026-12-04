type Color = [number, number, number] | string;

const colors = {
  primary: [0, 123, 255],
  secondary: "#6c757d",
} satisfies Record<string, Color>;

// colors.primary[0] // number (narrowed from tuple)
