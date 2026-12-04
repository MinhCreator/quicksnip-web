// app/dashboard/layout.tsx
export default function DashboardLayout({
  children,
  analytics,
  notifications,
}) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 300px", gap: 24 }}>
      <main>{children}</main>
      <aside style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {analytics}
        {notifications}
      </aside>
    </div>
  );
}
