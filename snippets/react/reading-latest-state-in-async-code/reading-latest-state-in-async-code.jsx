import { useState, useRef } from "react";

export default function Chat() {
  const [text, setText] = useState("");
  const textRef = useRef(text);

  const handleChange = (e) => {
    setText(e.target.value);
    textRef.current = e.target.value;
  };

  const handleSend = () => {
    setTimeout(() => {
      alert("Sending: " + textRef.current);
    }, 3000);
  };

  return (
    <div>
      <input value={text} onChange={handleChange} />
      <button onClick={handleSend}>Send</button>
    </div>
  );
}
