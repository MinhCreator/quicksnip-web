type CSSUnit = "px" | "rem" | "em" | "%" | "vh" | "vw";

type CSSLength = `${number}${CSSUnit}`;

const width: CSSLength = "100px"; // OK
const height: CSSLength = "50%"; // OK
// const bad: CSSLength = '10';   // Error

type CSSProperty = `margin${Capitalize<"top" | "bottom" | "left" | "right">}`;
// 'marginTop' | 'marginBottom' | 'marginLeft' | 'marginRight'
