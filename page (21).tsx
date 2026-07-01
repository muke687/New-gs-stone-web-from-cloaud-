import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCategoryBySlug, getSubcategories, getProducts } from "@/lib/data";
import ProductCard from "@/components/ProductCard";

export async function generateMetadata({ params }: { params: { category: string } }): Promise<Metadata> {
  const category = await getCategoryBySlug(params.category);
  if (!category) return {};
  return {
    title: category.meta_title || category.name,
    description: category.meta_description || category.description || undefined,
    alternates: { canonical: `/collections/${category.slug}` },
  };
}

export default async function CategoryPage({ params }: { params: { category: string } }) {
  const category = await getCategoryBySlug(params.category);
  if (!category) notFound();

  const [subcategories, products] = await Promise.all([
    getSubcategories(category.id),
    getProducts({ categoryId: category.id }),
  ]);

  return (
    <div className="mx-auto max-w-7xl px-6 py-20">
      <nav className="font-label text-xs uppercase tracking-widest2 text-stone">
        <Link href="/">Home</Link> / <Link href="/collections">Collections</Link> / <span className="text-gold">{category.name}</span>
      </nav>
      <h1 className="mt-4 font-display text-4xl text-charcoal">{category.name}</h1>
      {category.description && <p className="mt-3 max-w-2xl text-stone">{category.description}</p>}

      {subcategories.length > 0 && (
        <div className="mt-8 flex flex-wrap gap-3">
          {subcategories.map((s) => (
            <Link key={s.id} href={`/collections/${category.slug}?sub=${s.slug}`} className="border border-beige px-4 py-2 font-label text-xs uppercase tracking-widest2 text-stone hover:border-gold hover:text-gold">
              {s.name}
            </Link>
          ))}
        </div>
      )}

      <div className="mt-12 grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
        {products.length === 0 && <p className="col-span-full text-sm text-stone">No products in this collection yet.</p>}
        {products.map((p) => <ProductCard key={p.id} product={p} />)}
      </div>
    </div>
  );
}
