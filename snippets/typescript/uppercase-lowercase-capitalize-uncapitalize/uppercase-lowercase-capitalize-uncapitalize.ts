type Lower = "hello";
type Upper = Uppercase<Lower>; // 'HELLO'
type Cap = Capitalize<Lower>; // 'Hello'
type Uncap = Uncapitalize<"Hello">; // 'hello'
