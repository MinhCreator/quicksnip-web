// app/products/[slug]/page.tsx
export default async function ProductPage({ params }) {
  const { slug } = await params; // params is a Promise in Next.js 15

  const product = await fetch(`https://api.example.com/products/${slug}`).then(
    (r) => r.json(),
  );

  return (
    <div>
      <h1>{product.name}</h1>
      <p>{product.description}</p>
    </div>
  );
}
