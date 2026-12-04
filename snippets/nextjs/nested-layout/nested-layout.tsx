// app/dashboard/layout.tsx
export default function DashboardLayout({ children }) {
  return (
    <div style={{ display: "flex" }}>
      <nav style={{ width: 240 }}>
        <h2>Dashboard</h2>
        <a href="/dashboard">Overview</a>
        <a href="/dashboard/settings">Settings</a>
      </nav>
      <section style={{ flex: 1 }}>{children}</section>
    </div>
  );
}
