import Link from "next/link";
import { Product } from "@/types";

export default function ProductCard({ product }: { product: Product }) {
  const image = product.images?.[0];
  return (
    <Link
      href={`/product/${product.id}`}
      className="group block rounded-lg overflow-hidden border transition-transform hover:-translate-y-0.5"
      style={{ borderColor: "var(--line)", background: "var(--paper-dim)" }}
    >
      <div className="aspect-square bg-[var(--clay)]/10 flex items-center justify-center overflow-hidden">
        {image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={image} alt={product.title} className="w-full h-full object-cover" />
        ) : (
          <span className="text-xs opacity-50">No image yet</span>
        )}
      </div>
      <div className="p-4">
        <h3 className="text-base leading-snug" style={{ fontFamily: "var(--font-display)" }}>
          {product.title}
        </h3>
        {!product.ai_authenticity_flag && (
          <span className="text-xs" style={{ color: "var(--madder)" }}>Flagged for review</span>
        )}
        <p className="mt-2 text-sm" style={{ fontFamily: "var(--font-mono)", color: "var(--brass)" }}>
          ₹{product.price}
        </p>
      </div>
    </Link>
  );
}
