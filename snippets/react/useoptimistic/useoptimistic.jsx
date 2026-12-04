import { useState, useOptimistic, useRef } from "react";

async function sendMessage(prevMessages, formData) {
  const message = formData.get("message");
  return message;
}

export default function MessageList() {
  const [messages, setMessages] = useState([]);
  const [optimisticMessages, addOptimistic] = useOptimistic(
    messages,
    (state, newMessage) => [...state, { text: newMessage, sending: true }],
  );

  const formRef = useRef(null);

  const formAction = async (formData) => {
    const message = formData.get("message");
    addOptimistic(message);
    formRef.current?.reset();

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setMessages((prev) => [...prev, { text: message, sending: false }]);
  };

  return (
    <form action={formAction} ref={formRef}>
      <ul>
        {optimisticMessages.map((msg, i) => (
          <li key={i} style={{ opacity: msg.sending ? 0.5 : 1 }}>
            {msg.text} {msg.sending && "(sending...)"}
          </li>
        ))}
      </ul>
      <input name="message" type="text" required />
      <button type="submit">Send</button>
    </form>
  );
}
