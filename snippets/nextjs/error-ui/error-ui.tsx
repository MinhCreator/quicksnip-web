// app/products/error.tsx
"use client";

export default function Error({ error, reset }) {
  return (
    <div style={{ textAlign: "center", padding: 48 }}>
      <h2>Something went wrong!</h2>
      <p style={{ color: "#666" }}>{error.message}</p>
      <button onClick={reset}>Try again</button>
    </div>
  );
}
