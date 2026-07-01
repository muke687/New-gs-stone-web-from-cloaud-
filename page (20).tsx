import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { getCategories } from "@/lib/data";

export const metadata: Metadata = { title: "Collections" };

export default async function CollectionsPage() {
  const categories = await getCategories();
  return (
    <div className="mx-auto max-w-7xl px-6 py-20">
      <nav className="font-label text-xs uppercase tracking-widest2 text-stone">
        <Link href="/">Home</Link> / <span className="text-gold">Collections</span>
      </nav>
      <h1 className="mt-4 font-display text-4xl text-charcoal">All Collections</h1>
      <div className="mt-12 grid grid-cols-2 gap-6 md:grid-cols-3">
        {categories.length === 0 && <p className="text-sm text-stone">No collections yet — add some from the admin panel.</p>}
        {categories.map((c) => (
          <Link key={c.id} href={`/collections/${c.slug}`} className="group block">
            <div className="relative aspect-[4/3] overflow-hidden bg-beige">
              {c.image_url && <Image src={c.image_url} alt={c.name} fill className="object-cover transition-transform duration-700 group-hover:scale-105" />}
            </div>
            <h2 className="mt-3 font-display text-xl text-charcoal">{c.name}</h2>
            {c.description && <p className="mt-1 text-sm text-stone line-clamp-2">{c.description}</p>}
          </Link>
        ))}
      </div>
    </div>
  );
}
