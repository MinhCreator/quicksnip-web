// app/dashboard/page.tsx
export default async function DashboardPage() {
  // Fire all requests in parallel (no waterfall)
  const [user, posts, analytics] = await Promise.all([
    fetch("/api/user").then((r) => r.json()),
    fetch("/api/posts").then((r) => r.json()),
    fetch("/api/analytics").then((r) => r.json()),
  ]);

  return (
    <div>
      <h1>Welcome {user.name}</h1>
      <PostList posts={posts} />
      <AnalyticsChart data={analytics} />
    </div>
  );
}
