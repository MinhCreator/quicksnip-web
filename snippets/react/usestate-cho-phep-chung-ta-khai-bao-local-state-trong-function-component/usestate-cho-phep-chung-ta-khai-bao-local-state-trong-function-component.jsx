import React from "react";

// create state variable
// syntax: const [stateVariable] = React.useState(defaultValue);
function App() {
  const [language] = React.useState("javascript");
  // we use array destructuring to declare state variable

  return <div>I am learning {language}</div>;
}
