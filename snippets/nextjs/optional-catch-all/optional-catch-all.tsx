// app/blog/[[...slug]]/page.tsx — matches /blog, /blog/a, /blog/a/b
export default async function BlogPage({ params }) {
  const { slug } = await params;
  const segments = slug || [];

  return <div>Blog: {segments.join(" / ") || "Home"}</div>;
}
