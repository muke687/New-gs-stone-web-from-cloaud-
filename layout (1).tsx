import type { Metadata } from "next";
import Script from "next/script";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { getSettings } from "@/lib/data";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSettings();
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://example.com";
  return {
    metadataBase: new URL(siteUrl),
    title: { default: settings.meta_title, template: `%s | ${settings.business_name}` },
    description: settings.meta_description,
    icons: settings.favicon_url ? [{ url: settings.favicon_url }] : undefined,
    alternates: { canonical: "/" },
    openGraph: {
      title: settings.meta_title,
      description: settings.meta_description,
      images: settings.og_image_url ? [settings.og_image_url] : undefined,
      type: "website",
      siteName: settings.business_name,
    },
    twitter: {
      card: "summary_large_image",
      title: settings.meta_title,
      description: settings.meta_description,
    },
    robots: { index: true, follow: true },
  };
}

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const settings = await getSettings();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Store",
    name: settings.business_name,
    description: settings.meta_description,
    telephone: settings.phone,
    email: settings.email,
    address: settings.address,
    sameAs: [settings.instagram_url, settings.facebook_url].filter(Boolean),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {settings.google_analytics_id && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${settings.google_analytics_id}`} strategy="afterInteractive" />
          <Script id="ga-init" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${settings.google_analytics_id}');`}
          </Script>
        </>
      )}
      <Navbar settings={settings} />
      <main>{children}</main>
      <Footer settings={settings} />
      <WhatsAppFloat number={settings.whatsapp_number} template={settings.whatsapp_message_template} />
    </>
  );
}
