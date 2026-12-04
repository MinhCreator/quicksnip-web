// app/products/loading.tsx
export default function Loading() {
  return (
    <div style={{ display: "grid", gap: 16 }}>
      {[1, 2, 3, 4].map((i) => (
        <div
          key={i}
          style={{ height: 100, background: "#e0e0e0", borderRadius: 8 }}
        >
          <div style={{ padding: 16, opacity: 0.5 }}>
            <div
              style={{
                height: 20,
                width: "60%",
                background: "#ccc",
                marginBottom: 8,
              }}
            />
            <div style={{ height: 16, width: "40%", background: "#ddd" }} />
          </div>
        </div>
      ))}
    </div>
  );
}
