import Link from "next/link";
import Image from "next/image";
import { getSettings, getCategories, getProducts } from "@/lib/data";
import ProductCard from "@/components/ProductCard";
import MarbleVein from "@/components/MarbleVein";

export default async function HomePage() {
  const [settings, categories, featured] = await Promise.all([
    getSettings(),
    getCategories(),
    getProducts({ featured: true }),
  ]);

  return (
    <>
      {/* HERO */}
      <section className="relative flex min-h-[88vh] items-center overflow-hidden bg-charcoal text-ivory">
        <div className="absolute inset-0">
          {settings.hero_image_url ? (
            <Image src={settings.hero_image_url} alt={settings.hero_heading} fill priority className="object-cover opacity-50" />
          ) : (
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,#3a342c,transparent_60%),radial-gradient(circle_at_80%_70%,#241f1a,transparent_55%)]" />
          )}
        </div>
        <div className="relative mx-auto max-w-4xl px-6 text-center">
          <p className="label-eyebrow text-goldlight animate-fadeUp">{settings.tagline}</p>
          <h1 className="mt-5 font-display text-5xl leading-tight md:text-7xl animate-fadeUp" style={{ animationDelay: "120ms" }}>
            {settings.hero_heading}
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-base text-beige/90 animate-fadeUp" style={{ animationDelay: "240ms" }}>
            {settings.hero_subtext}
          </p>
          <MarbleVein className="mx-auto mt-8 h-6 w-64" />
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4 animate-fadeUp" style={{ animationDelay: "360ms" }}>
            <Link href="/collections" className="btn-gold">Explore Collection</Link>
            <a href={`https://wa.me/${settings.whatsapp_number}`} target="_blank" rel="noopener noreferrer" className="border border-ivory/40 px-7 py-3 font-label text-xs uppercase tracking-widest2 text-ivory hover:border-gold hover:text-gold transition-colors">
              WhatsApp
            </a>
            <a href={settings.instagram_url} target="_blank" rel="noopener noreferrer" className="border border-ivory/40 px-7 py-3 font-label text-xs uppercase tracking-widest2 text-ivory hover:border-gold hover:text-gold transition-colors">
              Instagram
            </a>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="text-center">
          <p className="label-eyebrow">Collections</p>
          <h2 className="mt-3 font-display text-3xl text-charcoal md:text-4xl">Shaped by Hand, Sorted by Craft</h2>
        </div>
        <div className="mt-12 grid grid-cols-2 gap-6 md:grid-cols-4">
          {categories.length === 0 && (
            <p className="col-span-full text-center text-sm text-stone">Categories you add in the admin panel will appear here.</p>
          )}
          {categories.map((c) => (
            <Link key={c.id} href={`/collections/${c.slug}`} className="group relative block aspect-square overflow-hidden bg-beige">
              {c.image_url && (
                <Image src={c.image_url} alt={c.name} fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
              )}
              <div className="absolute inset-0 bg-charcoal/30 transition-colors group-hover:bg-charcoal/45" />
              <div className="absolute inset-x-0 bottom-0 p-4">
                <h3 className="font-display text-xl text-ivory">{c.name}</h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* FEATURED */}
      {featured.length > 0 && (
        <section className="bg-marble py-24">
          <div className="mx-auto max-w-7xl px-6">
            <div className="text-center">
              <p className="label-eyebrow">Featured</p>
              <h2 className="mt-3 font-display text-3xl text-charcoal md:text-4xl">Signature Pieces</h2>
            </div>
            <div className="mt-12 grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
              {featured.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ABOUT TEASER */}
      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-24 md:grid-cols-2 md:items-center">
        <div className="relative aspect-[4/3] bg-beige">
          {settings.about_image_url && (
            <Image src={settings.about_image_url} alt={settings.about_heading} fill className="object-cover" />
          )}
        </div>
        <div>
          <p className="label-eyebrow">{settings.about_heading}</p>
          <h2 className="mt-3 font-display text-3xl text-charcoal md:text-4xl">A Legacy Carved in Stone</h2>
          <p className="mt-5 text-stone">{settings.about_text}</p>
          <Link href="/about" className="btn-outline mt-8 inline-flex">Our Story</Link>
        </div>
      </section>
    </>
  );
}
