// Interface (extends, declaration merging)
interface User {
  id: string;
  name: string;
  email: string;
}

interface Admin extends User {
  role: "admin";
  permissions: string[];
}

// Type alias (unions, intersections, primitives)
type Status = "active" | "inactive" | "pending";
type Point = { x: number; y: number };
type NamedPoint = Point & { name: string };
type ID = string | number;
