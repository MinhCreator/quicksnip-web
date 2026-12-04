// app/dashboard/page.tsx
import { db } from "@/lib/db";

export default async function DashboardPage() {
  const userCount = await db.user.count();
  const recentOrders = await db.order.findMany({
    take: 5,
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      <h1>Dashboard</h1>
      <p>Users: {userCount}</p>
      <ul>
        {recentOrders.map((order) => (
          <li key={order.id}>{order.total}</li>
        ))}
      </ul>
    </div>
  );
}
