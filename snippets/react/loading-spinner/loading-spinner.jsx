export default function Spinner({ size = 40, color = "#007bff" }) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: 24,
      }}
    >
      <div
        style={{
          width: size,
          height: size,
          border: `4px solid #e0e0e0`,
          borderTop: `4px solid ${color}`,
          borderRadius: "50%",
          animation: "spin 0.8s linear infinite",
        }}
      />
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}

// Usage:
// if (loading) return <Spinner />;
