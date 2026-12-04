// Lazy-load a heavy client component
import dynamic from "next/dynamic";

const HeavyChart = dynamic(() => import("@/components/HeavyChart"), {
  loading: () => (
    <div style={{ height: 400, background: "#f0f0f0" }}>Loading chart...</div>
  ),
  ssr: false, // Skip SSR if it uses browser APIs
});

export default function Dashboard() {
  return (
    <div>
      <h1>Dashboard</h1>
      <HeavyChart />
    </div>
  );
}
