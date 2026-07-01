"use client";
import { useEffect, useState } from "react";
import AdminSidebar from "@/components/AdminSidebar";
import { useAdminAuth } from "@/lib/admin-auth";
import { supabaseBrowser } from "@/lib/supabase-browser";
import Link from "next/link";

export default function DashboardPage() {
  const { loading } = useAdminAuth();
  const [stats, setStats] = useState({ products: 0, categories: 0, subcategories: 0 });

  useEffect(() => {
    const sb = supabaseBrowser();
    Promise.all([
      sb.from("products").select("id", { count: "exact", head: true }),
      sb.from("categories").select("id", { count: "exact", head: true }),
      sb.from("subcategories").select("id", { count: "exact", head: true }),
    ]).then(([p, c, s]) =>
      setStats({ products: p.count || 0, categories: c.count || 0, subcategories: s.count || 0 })
    );
  }, []);

  if (loading) return <div className="flex h-screen items-center justify-center bg-[#0a0a0a] text-white/40 text-sm">Loading…</div>;

  const cards = [
    { label: "Products", count: stats.products, href: "/admin/products" },
    { label: "Categories", count: stats.categories, href: "/admin/categories" },
    { label: "Subcategories", count: stats.subcategories, href: "/admin/subcategories" },
  ];

  return (
    <div className="flex">
      <AdminSidebar />
      <div className="flex-1 overflow-y-auto p-10">
        <h1 className="font-serif text-2xl text-white">Dashboard</h1>
        <p className="mt-1 text-sm text-white/40">Overview of your GS Stone Crafts catalogue</p>

        <div className="mt-8 grid gap-5 sm:grid-cols-3">
          {cards.map((c) => (
            <Link key={c.label} href={c.href} className="border border-white/10 bg-white/5 p-6 hover:border-[#B08D57]/40 transition-colors">
              <p className="text-4xl font-serif text-white">{c.count}</p>
              <p className="mt-1 text-xs uppercase tracking-widest text-white/40">{c.label}</p>
            </Link>
          ))}
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          <Link href="/admin/products/new" className="border border-[#B08D57]/40 bg-[#B08D57]/10 p-6 hover:bg-[#B08D57]/20 transition-colors">
            <p className="text-sm text-[#B08D57]">+ Add New Product</p>
          </Link>
          <Link href="/admin/categories/new" className="border border-white/10 bg-white/5 p-6 hover:border-white/20 transition-colors">
            <p className="text-sm text-white/60">+ Add New Category</p>
          </Link>
          <Link href="/admin/settings" className="border border-white/10 bg-white/5 p-6 hover:border-white/20 transition-colors">
            <p className="text-sm text-white/60">⚙ Edit Site Settings</p>
          </Link>
          <a href="/" target="_blank" rel="noopener noreferrer" className="border border-white/10 bg-white/5 p-6 hover:border-white/20 transition-colors">
            <p className="text-sm text-white/60">↗ View Public Website</p>
          </a>
        </div>
      </div>
    </div>
  );
}
