// app/products/page.tsx
export default async function ProductsPage() {
  let products;

  try {
    const res = await fetch("https://api.example.com/products", {
      next: { revalidate: 3600 },
    });
    if (!res.ok) throw new Error("Failed to fetch");
    products = await res.json();
  } catch (error) {
    // Will be caught by the nearest error.tsx boundary
    throw new Error("Failed to load products. Please try again.");
  }

  return (
    <ul>
      {products.map((p) => (
        <li key={p.id}>{p.name}</li>
      ))}
    </ul>
  );
}
