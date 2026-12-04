// Sidebar.tsx — Client Component
"use client";

export default function Sidebar({ children }) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside style={{ width: collapsed ? 60 : 240 }}>
      <button onClick={() => setCollapsed(!collapsed)}>Toggle</button>
      {children}
    </aside>
  );
}
