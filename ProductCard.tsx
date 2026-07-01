import Link from "next/link";
import Image from "next/image";
import type { Product } from "@/types";

export default function ProductCard({ product }: { product: Product }) {
  const image = product.images?.[0] || "/marble/placeholder.svg";
  return (
    <Link href={`/product/${product.slug}`} className="group block">
      <div className="relative aspect-[4/5] overflow-hidden bg-beige">
        <Image
          src={image}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 50vw, 25vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        {!product.is_available && (
          <span className="absolute left-3 top-3 bg-charcoal px-3 py-1 font-label text-[10px] uppercase tracking-widest2 text-ivory">
            Made to Order
          </span>
        )}
      </div>
      <div className="mt-3">
        <h3 className="font-display text-lg text-charcoal">{product.name}</h3>
        <p className="font-label text-xs uppercase tracking-widest2 text-stone">{product.material || "Marble"}</p>
      </div>
    </Link>
  );
}
