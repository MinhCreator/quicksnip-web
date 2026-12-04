// app/layout.tsx — Server Component
import Sidebar from "./Sidebar"; // Client Component
import NavLinks from "./NavLinks"; // Server Component

export default function Layout({ children }) {
  return (
    <Sidebar>
      {/* NavLinks is a Server Component — it's rendered on the server
          and passed as children to the Client Component */}
      <NavLinks />
      {children}
    </Sidebar>
  );
}
