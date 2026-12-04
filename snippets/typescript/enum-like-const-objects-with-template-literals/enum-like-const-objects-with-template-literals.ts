const Colors = {
  Primary: "#007bff",
  Secondary: "#6c757d",
  Success: "#28a745",
} as const;

type ColorName = keyof typeof Colors;
type ColorValue = (typeof Colors)[ColorName];
type ColorVar = `--color-${ToCamel<ColorName & string>}`;
// '--color-primary' | '--color-secondary' | '--color-success'
