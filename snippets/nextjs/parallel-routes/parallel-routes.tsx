// app/dashboard/@analytics/page.tsx
export default async function Analytics() {
  const data = await fetch("/api/analytics").then((r) => r.json());
  return <div>Views: {data.views}</div>;
}
