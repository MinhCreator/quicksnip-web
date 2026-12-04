// app/dashboard/@notifications/page.tsx
export default async function Notifications() {
  const notifs = await fetch("/api/notifications").then((r) => r.json());
  return (
    <ul>
      {notifs.map((n) => (
        <li key={n.id}>{n.text}</li>
      ))}
    </ul>
  );
}
