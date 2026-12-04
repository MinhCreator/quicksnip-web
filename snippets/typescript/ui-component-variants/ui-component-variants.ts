type ButtonProps =
  | { variant: "primary"; size?: "sm" | "md" | "lg" }
  | { variant: "secondary"; size?: "sm" | "md" | "lg" }
  | { variant: "ghost"; iconOnly?: boolean }
  | { variant: "danger"; confirmText?: string };

function Button(props: ButtonProps) {
  switch (props.variant) {
    case "primary":
    case "secondary":
      return `<button class="${props.variant} ${props.size ?? "md"}">`;
    case "ghost":
      return `<button class="ghost">${props.iconOnly ? "icon" : ""}`;
    case "danger":
      return `<button class="danger" data-confirm="${props.confirmText ?? ""}">`;
  }
}
