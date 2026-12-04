// app/products/[slug]/page.tsx
export default async function ProductPage({ params }) {
  const { slug } = await params;

  const product = await fetch(`https://api.example.com/products/${slug}`, {
    next: { revalidate: 60 }, // Revalidate every 60 seconds
  }).then((r) => r.json());

  return (
    <div>
      <h1>{product.name}</h1>
      <p>{product.price}</p>
    </div>
  );
}

// Pre-render the most popular products at build time
export async function generateStaticParams() {
  const products = await fetch(
    "https://api.example.com/products?limit=10",
  ).then((r) => r.json());
  return products.map((p) => ({ slug: p.slug }));
}
