// app/products/[slug]/page.tsx
export async function generateStaticParams() {
  const products = await fetch("https://api.example.com/products").then((r) =>
    r.json(),
  );

  return products.map((product) => ({
    slug: product.slug,
  }));
}
