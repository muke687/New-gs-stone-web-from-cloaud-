"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import AdminSidebar from "@/components/AdminSidebar";
import { useAdminAuth } from "@/lib/admin-auth";
import { supabaseBrowser } from "@/lib/supabase-browser";
import toast, { Toaster } from "react-hot-toast";
import type { Product } from "@/types";

export default function AdminProductsPage() {
  const { loading } = useAdminAuth();
  const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState("");

  async function fetchProducts() {
    const sb = supabaseBrowser();
    const { data } = await sb.from("products").select("*").order("sort_order");
    setProducts((data as Product[]) || []);
  }

  useEffect(() => { fetchProducts(); }, []);

  async function deleteProduct(id: string) {
    if (!confirm("Delete this product?")) return;
    const sb = supabaseBrowser();
    await sb.from("products").delete().eq("id", id);
    toast.success("Deleted");
    fetchProducts();
  }

  async function toggleFeatured(p: Product) {
    const sb = supabaseBrowser();
    await sb.from("products").update({ is_featured: !p.is_featured }).eq("id", p.id);
    fetchProducts();
  }

  async function toggleAvailable(p: Product) {
    const sb = supabaseBrowser();
    await sb.from("products").update({ is_available: !p.is_available }).eq("id", p.id);
    fetchProducts();
  }

  async function duplicateProduct(p: Product) {
    const sb = supabaseBrowser();
    const { name, ...rest } = p;
    await sb.from("products").insert({
      ...rest,
      name: `${name} (Copy)`,
      slug: `${p.slug}-copy-${Date.now()}`,
      id: undefined,
      created_at: undefined,
      updated_at: undefined,
    });
    toast.success("Duplicated!");
    fetchProducts();
  }

  const filtered = products.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));

  if (loading) return <div className="flex h-screen items-center justify-center bg-[#0a0a0a] text-white/40 text-sm">Loading…</div>;

  return (
    <div className="flex">
      <Toaster position="top-right" />
      <AdminSidebar />
      <div className="flex-1 p-10">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <h1 className="font-serif text-2xl text-white">Products</h1>
          <div className="flex gap-3">
            <input
              placeholder="Search products…"
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="border border-white/10 bg-white/5 px-4 py-2 text-sm text-white outline-none focus:border-[#B08D57] w-56"
            />
            <Link href="/admin/products/new" className="bg-[#B08D57] px-5 py-2 text-xs uppercase tracking-widest text-white whitespace-nowrap">
              + Add Product
            </Link>
          </div>
        </div>

        <div className="mt-8 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/10 text-left text-xs uppercase tracking-widest text-white/30">
                <th className="pb-3 pr-4">Image</th>
                <th className="pb-3 pr-4">Name</th>
                <th className="pb-3 pr-4">Material</th>
                <th className="pb-3 pr-4">Featured</th>
                <th className="pb-3 pr-4">Available</th>
                <th className="pb-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 && (
                <tr><td colSpan={6} className="py-10 text-center text-white/30">
                  {search ? "No results found." : "No products yet. Add your first product!"}
                </td></tr>
              )}
              {filtered.map(p => (
                <tr key={p.id} className="border-b border-white/5 hover:bg-white/5">
                  <td className="py-3 pr-4">
                    <div className="h-14 w-14 bg-white/10 overflow-hidden">
                      {p.images?.[0] && (
                        <Image src={p.images[0]} alt={p.name} width={56} height={56} className="h-full w-full object-cover" />
                      )}
                    </div>
                  </td>
                  <td className="py-3 pr-4 text-white">{p.name}</td>
                  <td className="py-3 pr-4 text-white/40">{p.material || "—"}</td>
                  <td className="py-3 pr-4">
                    <button onClick={() => toggleFeatured(p)} className={`text-xs ${p.is_featured ? "text-[#B08D57]" : "text-white/30"}`}>
                      {p.is_featured ? "★ Featured" : "☆ No"}
                    </button>
                  </td>
                  <td className="py-3 pr-4">
                    <button onClick={() => toggleAvailable(p)} className={`text-xs ${p.is_available ? "text-green-400" : "text-orange-400"}`}>
                      {p.is_available ? "In Stock" : "Order"}
                    </button>
                  </td>
                  <td className="py-3 flex gap-3 flex-wrap">
                    <Link href={`/admin/products/${p.id}/edit`} className="text-xs text-[#B08D57] hover:underline">Edit</Link>
                    <button onClick={() => duplicateProduct(p)} className="text-xs text-white/40 hover:text-white">Duplicate</button>
                    <button onClick={() => deleteProduct(p.id)} className="text-xs text-red-400 hover:underline">Delete</button>
                    <a href={`/product/${p.slug}`} target="_blank" rel="noopener noreferrer" className="text-xs text-white/30 hover:text-white">↗ View</a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
