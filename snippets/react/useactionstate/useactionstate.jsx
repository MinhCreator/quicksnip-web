import { useActionState } from "react";

async function submitForm(prevState, formData) {
  const name = formData.get("name");
  const res = await fetch("/api/users", {
    method: "POST",
    body: JSON.stringify({ name }),
    headers: { "Content-Type": "application/json" },
  });

  if (!res.ok) {
    return { error: "Failed to create user" };
  }
  return { success: true, name };
}

export default function AddUserForm() {
  const [state, formAction, pending] = useActionState(submitForm, {
    error: null,
  });

  return (
    <form action={formAction}>
      <input name="name" type="text" required />
      <button type="submit" disabled={pending}>
        {pending ? "Creating..." : "Add User"}
      </button>
      {state?.error && <p style={{ color: "red" }}>{state.error}</p>}
      {state?.success && (
        <p style={{ color: "green" }}>User {state.name} created!</p>
      )}
    </form>
  );
}
