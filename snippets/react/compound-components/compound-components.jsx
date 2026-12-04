import { createContext, useContext, useState } from "react";

const AccordionContext = createContext(null);

function Accordion({ children, defaultOpen = null }) {
  const [openIndex, setOpenIndex] = useState(defaultOpen);
  return (
    <AccordionContext.Provider value={{ openIndex, setOpenIndex }}>
      {children}
    </AccordionContext.Provider>
  );
}

function Item({ index, title, children }) {
  const { openIndex, setOpenIndex } = useContext(AccordionContext);
  const isOpen = openIndex === index;

  return (
    <div>
      <button
        onClick={() => setOpenIndex(isOpen ? null : index)}
        style={{
          width: "100%",
          textAlign: "left",
          padding: 12,
          fontWeight: "bold",
        }}
      >
        {title}
      </button>
      {isOpen && <div style={{ padding: 12 }}>{children}</div>}
    </div>
  );
}

Accordion.Item = Item;
export default Accordion;

// Usage:
// <Accordion defaultOpen={0}>
//   <Accordion.Item index={0} title="Section 1">Content 1</Accordion.Item>
//   <Accordion.Item index={1} title="Section 2">Content 2</Accordion.Item>
// </Accordion>
