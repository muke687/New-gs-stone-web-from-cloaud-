import Image from "next/image";
import type { Metadata } from "next";
import { getSettings } from "@/lib/data";
import MarbleVein from "@/components/MarbleVein";

export const metadata: Metadata = { title: "About" };

export default async function AboutPage() {
  const settings = await getSettings();
  return (
    <div className="mx-auto max-w-5xl px-6 py-20">
      <p className="label-eyebrow text-center">Our Story</p>
      <h1 className="mt-3 text-center font-display text-4xl text-charcoal md:text-5xl">{settings.about_heading}</h1>
      <MarbleVein className="mx-auto mt-6 h-6 w-48" />
      <div className="mt-12 grid gap-12 md:grid-cols-2 md:items-center">
        <div className="relative aspect-[4/3] bg-beige">
          {settings.about_image_url && <Image src={settings.about_image_url} alt={settings.about_heading} fill className="object-cover" />}
        </div>
        <p className="whitespace-pre-line text-lg leading-relaxed text-stone">{settings.about_text}</p>
      </div>
    </div>
  );
}
