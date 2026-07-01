import Link from "next/link";
import type { SiteSettings } from "@/types";
import MarbleVein from "./MarbleVein";

export default function Footer({ settings }: { settings: SiteSettings }) {
  return (
    <footer className="border-t border-beige bg-charcoal text-ivory">
      <MarbleVein className="h-6 w-full opacity-40" />
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-4">
        <div>
          <h3 className="font-display text-xl">{settings.business_name}</h3>
          <p className="mt-3 text-sm text-beige/80">{settings.tagline}</p>
        </div>
        <div>
          <p className="label-eyebrow text-goldlight">Explore</p>
          <ul className="mt-3 space-y-2 text-sm text-beige/90">
            <li><Link href="/collections">Collections</Link></li>
            <li><Link href="/about">About</Link></li>
            <li><Link href="/contact">Contact</Link></li>
            <li><Link href="/search">Search</Link></li>
          </ul>
        </div>
        <div>
          <p className="label-eyebrow text-goldlight">Contact</p>
          <ul className="mt-3 space-y-2 text-sm text-beige/90">
            <li>{settings.phone}</li>
            <li>{settings.email}</li>
            <li>{settings.address}</li>
          </ul>
        </div>
        <div>
          <p className="label-eyebrow text-goldlight">Follow</p>
          <ul className="mt-3 space-y-2 text-sm text-beige/90">
            <li><a href={settings.instagram_url} target="_blank" rel="noopener noreferrer">Instagram</a></li>
            <li><a href={settings.facebook_url} target="_blank" rel="noopener noreferrer">Facebook</a></li>
            {settings.youtube_url && <li><a href={settings.youtube_url} target="_blank" rel="noopener noreferrer">YouTube</a></li>}
          </ul>
        </div>
      </div>
      <div className="border-t border-stone/40 px-6 py-5 text-center text-xs text-beige/60">
        <p>© {new Date().getFullYear()} {settings.business_name}. All rights reserved. ·{" "}
          <Link href="/privacy" className="underline">Privacy Policy</Link> ·{" "}
          <Link href="/terms" className="underline">Terms</Link>
        </p>
      </div>
    </footer>
  );
}
