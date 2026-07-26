import { api } from "@/lib/api";
import { Product } from "@/types";
import { notFound } from "next/navigation";

async function getProduct(id: string): Promise<Product | null> {
  try {
    const { data } = await api.get(`/api/products/${id}`);
    return data;
  } catch {
    return null;
  }
}

export default async function ProductDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = await getProduct(id);
  if (!product) notFound();

  return (
    <main className="max-w-4xl mx-auto px-6 py-12 grid md:grid-cols-2 gap-10">
      <div className="aspect-square rounded-lg overflow-hidden" style={{ background: "var(--paper-dim)" }}>
        {product.images?.[0] && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={product.images[0]} alt={product.title} className="w-full h-full object-cover" />
        )}
      </div>
      <div>
        <h1 className="text-3xl" style={{ fontFamily: "var(--font-display)" }}>{product.title}</h1>
        <p className="mt-3 text-xl" style={{ fontFamily: "var(--font-mono)", color: "var(--brass)" }}>
          ₹{product.price}
        </p>
        <p className="mt-6 text-sm opacity-80 leading-relaxed">
          {product.ai_generated_description || product.description}
        </p>
        {product.ai_generated_story && (
          <div className="mt-6 p-4 rounded-lg text-sm" style={{ background: "var(--paper-dim)" }}>
            <p className="text-xs uppercase tracking-wider opacity-60 mb-2" style={{ fontFamily: "var(--font-mono)" }}>
              The craft behind it
            </p>
            {product.ai_generated_story}
          </div>
        )}
        <button className="mt-8 w-full py-3 rounded-full text-sm" style={{ background: "var(--madder)", color: "var(--paper)" }}>
          Add to cart
        </button>
      </div>
    </main>
  );
}
