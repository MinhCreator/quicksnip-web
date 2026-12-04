// app/posts/page.tsx — Server Component (initial data)
export default async function PostsPage() {
  const initialPosts = await fetch("/api/posts?page=1").then((r) => r.json());

  return <PostListWithLoadMore initialPosts={initialPosts} />;
}
