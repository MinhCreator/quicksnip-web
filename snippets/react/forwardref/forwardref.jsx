import { forwardRef } from "react";

const FancyInput = forwardRef((props, ref) => {
  return <input ref={ref} style={{ border: "2px solid blue" }} {...props} />;
});

export default FancyInput;

// Usage:
// const ref = useRef(null);
// <FancyInput ref={ref} />
// ref.current?.focus();
