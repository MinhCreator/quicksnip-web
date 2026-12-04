// app/components/MessageList.tsx
"use client";

import { useOptimistic, useRef } from "react";
import { sendMessage } from "@/app/actions";

export default function MessageList({ messages }) {
  const [optimisticMessages, addOptimistic] = useOptimistic(
    messages,
    (state, newMessage) => [...state, { text: newMessage, sending: true }],
  );

  const formRef = useRef(null);

  const formAction = async (formData) => {
    const message = formData.get("message");
    addOptimistic(message);
    formRef.current?.reset();
    await sendMessage(formData);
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
      <input name="message" required />
      <button type="submit">Send</button>
    </form>
  );
}
