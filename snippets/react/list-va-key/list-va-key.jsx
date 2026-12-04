function App() {
  const people = ["John", "Bob", "Fred"];

  return (
    <ul>
      {/* keys need to be primitive values, ideally a generated id */}
      {people.map((person) => (
        <Person key={person} name={person} />
      ))}
    </ul>
  );
}

// If you don't have ids with your set of data or unique primitive values,
// you can use the second parameter of .map() to get each elements index
function App() {
  const people = ["John", "Bob", "Fred"];

  return (
    <ul>
      {/* use array element index for key */}
      {people.map((person, i) => (
        <Person key={i} name={person} />
      ))}
    </ul>
  );
}
