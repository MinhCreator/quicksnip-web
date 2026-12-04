import { forwardRef, useImperativeHandle, useRef } from "react";

const CustomInput = forwardRef((props, ref) => {
  const inputRef = useRef(null);

  useImperativeHandle(ref, () => ({
    focus: () => inputRef.current?.focus(),
    clear: () => {
      inputRef.current.value = "";
    },
    getValue: () => inputRef.current?.value,
  }));

  return <input ref={inputRef} {...props} />;
});

export default CustomInput;

// Usage:
// const inputRef = useRef();
// <CustomInput ref={inputRef} />
// inputRef.current?.focus();
// inputRef.current?.clear();
