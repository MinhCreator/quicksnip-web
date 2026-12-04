// app/(marketing)/layout.tsx — isolated layout for marketing pages
export default function MarketingLayout({ children }) {
  return (
    <div>
      <nav>Marketing Nav</nav>
      {children}
      <footer>Marketing Footer</footer>
    </div>
  );
}

// app/(dashboard)/layout.tsx — isolated layout for dashboard pages
export default function DashboardLayout({ children }) {
  return (
    <div style={{ display: "flex" }}>
      <DashboardSidebar />
      <main>{children}</main>
    </div>
  );
}
