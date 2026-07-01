import type { Metadata } from "next";
import { getSettings } from "@/lib/data";

export const metadata: Metadata = { title: "Contact" };

export default async function ContactPage() {
  const settings = await getSettings();
  return (
    <div className="mx-auto max-w-4xl px-6 py-20">
      <p className="label-eyebrow text-center">Get in Touch</p>
      <h1 className="mt-3 text-center font-display text-4xl text-charcoal md:text-5xl">Contact Us</h1>
      <div className="mt-12 grid gap-8 sm:grid-cols-3 text-center">
        <div>
          <p className="label-eyebrow">Phone</p>
          <a href={`tel:${settings.phone}`} className="mt-2 block text-charcoal">{settings.phone}</a>
        </div>
        <div>
          <p className="label-eyebrow">Email</p>
          <a href={`mailto:${settings.email}`} className="mt-2 block text-charcoal">{settings.email}</a>
        </div>
        <div>
          <p className="label-eyebrow">Address</p>
          <p className="mt-2 text-charcoal">{settings.address}</p>
        </div>
      </div>
      <div className="mt-10 flex justify-center gap-4">
        <a href={`https://wa.me/${settings.whatsapp_number}`} target="_blank" rel="noopener noreferrer" className="btn-gold">WhatsApp Us</a>
        <a href={settings.instagram_url} target="_blank" rel="noopener noreferrer" className="btn-outline">Instagram</a>
      </div>
      {settings.google_map_embed && (
        <div className="mt-14 aspect-video w-full" dangerouslySetInnerHTML={{ __html: settings.google_map_embed }} />
      )}
    </div>
  );
}
