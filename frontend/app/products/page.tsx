import { api } from "@/lib/api";
import { Product } from "@/types";
import ProductCard from "@/components/ProductCard";

async function getProducts(): Promise<Product[]> {
  try {
    const { data } = await api.get("/api/products");
    return data;
  } catch {
    return [];
  }
}

export default async function ProductsPage() {
  const products = await getProducts();

  return (
    <main className="max-w-6xl mx-auto px-6 py-12">
      <h1 className="text-3xl mb-8" style={{ fontFamily: "var(--font-display)" }}>All handcrafted pieces</h1>
      {products.length === 0 ? (
        <p className="opacity-70 text-sm">
          No products yet — once the backend is running with{" "}
          <code style={{ fontFamily: "var(--font-mono)" }}>python seed.py</code> and an artisan
          lists a product, it will show up here.
        </p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </main>
  );
}
