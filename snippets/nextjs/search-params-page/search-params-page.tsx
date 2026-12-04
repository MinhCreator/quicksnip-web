// app/products/page.tsx — read search params
export default async function ProductsPage({ searchParams }) {
  const { q, page, sort } = await searchParams;
  const currentPage = parseInt(page || "1");
  const currentSort = sort || "name";

  const products = await db.product.findMany({
    where: q ? { name: { contains: q } } : {},
    orderBy: { [currentSort]: "asc" },
    skip: (currentPage - 1) * 20,
    take: 20,
  });

  return <ProductList products={products} />;
}
