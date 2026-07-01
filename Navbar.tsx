"use client";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import type { SiteSettings } from "@/types";

const links = [
  { href: "/", label: "Home" },
  { href: "/collections", label: "Collections" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar({ settings }: { settings: SiteSettings }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-beige bg-ivory/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-3 font-display text-2xl tracking-wide text-charcoal">
          {settings.logo_url ? (
            <Image src={settings.logo_url} alt={settings.business_name} width={40} height={40} className="h-10 w-10 object-contain" />
          ) : null}
          {settings.business_name}
        </Link>

        <nav className="hidden gap-10 font-label text-xs uppercase tracking-widest2 md:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="text-stone transition-colors hover:text-gold">
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <Link href="/search" aria-label="Search" className="text-stone hover:text-gold">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" /></svg>
          </Link>
          <a href={settings.instagram_url} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-stone hover:text-gold">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" /></svg>
          </a>
        </div>

        <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M3 6h18M3 12h18M3 18h18" /></svg>
        </button>
      </div>

      {open && (
        <nav className="flex flex-col gap-1 border-t border-beige bg-ivory px-6 py-4 font-label text-sm uppercase tracking-widest2 md:hidden">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="py-2 text-stone" onClick={() => setOpen(false)}>
              {l.label}
            </Link>
          ))}
          <Link href="/search" className="py-2 text-stone" onClick={() => setOpen(false)}>Search</Link>
        </nav>
      )}
    </header>
  );
}
