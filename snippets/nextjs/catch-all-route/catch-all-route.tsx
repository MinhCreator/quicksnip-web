// app/docs/[...slug]/page.tsx
export default async function DocPage({ params }) {
  const { slug } = await params;
  // slug is an array like ['getting-started', 'installation']

  return <div>Docs: {slug.join(" / ")}</div>;
}
