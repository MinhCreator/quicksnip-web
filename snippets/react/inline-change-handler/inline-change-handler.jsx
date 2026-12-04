import { useState } from "react";

export default function DynamicForm() {
  const [fields, setFields] = useState({ name: "", email: "", role: "" });

  const handleChange = (e) => {
    setFields((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <form>
      <input name="name" value={fields.name} onChange={handleChange} />
      <input name="email" value={fields.email} onChange={handleChange} />
      <input name="role" value={fields.role} onChange={handleChange} />
    </form>
  );
}
