"use client";
import { useState, useTransition } from "react";
import Link from "next/link";
import type { Product } from "@/types";

export default function SearchPage() {
  const [q, setQ] = useState("");
  const [results, setResults] = useState<Product[]>([]);
  const [isPending, startTransition] = useTransition();

  async function handleChange(value: string) {
    setQ(value);
    if (value.trim().length < 2) {
      setResults([]);
      return;
    }
    startTransition(async () => {
      const res = await fetch(`/api/search?q=${encodeURIComponent(value)}`);
      const data = await res.json();
      setResults(data.results || []);
    });
  }

  return (
    <div className="mx-auto max-w-3xl px-6 py-20">
      <h1 className="font-display text-4xl text-charcoal">Search</h1>
      <input
        autoFocus
        value={q}
        onChange={(e) => handleChange(e.target.value)}
        placeholder="Search marble statues, inlay art, decor…"
        className="mt-8 w-full border-b border-beige bg-transparent py-3 font-display text-xl text-charcoal outline-none focus:border-gold"
      />
      <div className="mt-8 space-y-4">
        {isPending && <p className="text-sm text-stone">Searching…</p>}
        {!isPending && q.length >= 2 && results.length === 0 && (
          <p className="text-sm text-stone">No products found for "{q}".</p>
        )}
        {results.map((p) => (
          <Link key={p.id} href={`/product/${p.slug}`} className="block border-b border-beige py-3 hover:border-gold">
            <p className="font-display text-lg text-charcoal">{p.name}</p>
            <p className="font-label text-xs uppercase tracking-widest2 text-stone">{p.material}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
