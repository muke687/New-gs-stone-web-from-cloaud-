import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProductBySlug, getSettings } from "@/lib/data";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import ProductGallery from "@/components/ProductGallery";

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const product = await getProductBySlug(params.slug);
  if (!product) return {};
  return {
    title: product.meta_title || product.name,
    description: product.meta_description || product.description || undefined,
    alternates: { canonical: `/product/${product.slug}` },
    openGraph: { images: product.images?.[0] ? [product.images[0]] : undefined },
  };
}

export default async function ProductPage({ params }: { params: { slug: string } }) {
  const [product, settings] = await Promise.all([getProductBySlug(params.slug), getSettings()]);
  if (!product) notFound();

  const whatsappHref = buildWhatsAppLink(
    settings.whatsapp_number,
    product.whatsapp_message || settings.whatsapp_message_template,
    product.name
  );

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: product.images,
    material: product.material,
    brand: { "@type": "Brand", name: settings.business_name },
  };

  return (
    <div className="mx-auto max-w-7xl px-6 py-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav className="font-label text-xs uppercase tracking-widest2 text-stone">
        <Link href="/">Home</Link> / <Link href="/collections">Collections</Link> / <span className="text-gold">{product.name}</span>
      </nav>

      <div className="mt-8 grid gap-12 md:grid-cols-2">
        <ProductGallery images={product.images?.length ? product.images : ["/marble/placeholder.svg"]} alt={product.name} />

        <div>
          <h1 className="font-display text-4xl text-charcoal">{product.name}</h1>
          {!product.is_available && (
            <p className="mt-2 font-label text-xs uppercase tracking-widest2 text-gold">Made to Order</p>
          )}
          {product.description && <p className="mt-6 text-stone leading-relaxed">{product.description}</p>}

          <dl className="mt-8 grid grid-cols-2 gap-4 border-t border-beige pt-6 text-sm">
            {product.dimensions && (
              <div><dt className="label-eyebrow">Dimensions</dt><dd className="mt-1 text-charcoal">{product.dimensions}</dd></div>
            )}
            {product.material && (
              <div><dt className="label-eyebrow">Material</dt><dd className="mt-1 text-charcoal">{product.material}</dd></div>
            )}
            {product.finish && (
              <div><dt className="label-eyebrow">Finish</dt><dd className="mt-1 text-charcoal">{product.finish}</dd></div>
            )}
            {product.weight && (
              <div><dt className="label-eyebrow">Weight</dt><dd className="mt-1 text-charcoal">{product.weight}</dd></div>
            )}
          </dl>

          <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="btn-gold mt-10 inline-flex w-full sm:w-auto">
            Inquire on WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
